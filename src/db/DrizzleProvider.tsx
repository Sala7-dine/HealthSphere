import migrations from '@/drizzle/migrations';
import { drizzle } from 'drizzle-orm/expo-sqlite';
import { migrate } from 'drizzle-orm/expo-sqlite/migrator';
import { deleteDatabaseAsync, openDatabaseAsync, SQLiteDatabase } from 'expo-sqlite';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import * as schema from './schema';

type DrizzleDb = ReturnType<typeof drizzle<typeof schema>>;

const DrizzleContext = createContext<DrizzleDb | null>(null);

export function useDb(): DrizzleDb {
    const db = useContext(DrizzleContext);
    if (!db) throw new Error('useDb must be used within DrizzleProvider');
    return db;
}

// Module-level singletons — survive React StrictMode double-mount/unmount
let _initPromise: Promise<DrizzleDb> | null = null;
let _sqliteDb: SQLiteDatabase | null = null;

/** Directly wipe every known OPFS location for 'app.db' using the browser API. */
async function forceDeleteOPFS(name: string): Promise<void> {
    if (typeof navigator === 'undefined' || !navigator.storage?.getDirectory) return;
    try {
        const root = await navigator.storage.getDirectory();
        // wa-sqlite stores files directly in OPFS root
        for (const entry of [`${name}`, `${name}-journal`, `${name}-wal`, `${name}-shm`]) {
            try { await root.removeEntry(entry); } catch (_) { /* not found is fine */ }
        }
        // Some versions use a subdirectory
        try {
            const dir = await root.getDirectoryHandle('SQLite', { create: false });
            for (const entry of [`${name}`, `${name}-journal`]) {
                try { await dir.removeEntry(entry); } catch (_) { /* ignore */ }
            }
        } catch (_) { /* no SQLite subdir */ }
    } catch (e) {
        console.warn('[DrizzleProvider] forceDeleteOPFS failed:', e);
    }
}

/** After wiping the file, reload the page once (guarded against infinite loops). */
function reloadOnce(): void {
    if (typeof window === 'undefined') return;
    const key = '__db_reload_attempt__';
    const lastAttempt = parseInt(sessionStorage.getItem(key) ?? '0', 10);
    const now = Date.now();
    // Allow one forced reload per 10-second window
    if (now - lastAttempt > 10_000) {
        sessionStorage.setItem(key, String(now));
        console.warn('[DrizzleProvider] Forcing page reload to release stale OPFS worker…');
        window.location.reload();
    } else {
        console.error('[DrizzleProvider] Database recovery failed — please reload the page manually.');
    }
}

async function openWithRetry(retries = 4, delayMs = 400): Promise<SQLiteDatabase> {
    for (let attempt = 0; attempt < retries; attempt++) {
        try {
            const sqlite = await openDatabaseAsync('app.db');
            _sqliteDb = sqlite;
            return sqlite;
        } catch (e: any) {
            const msg: string = e?.message ?? '';
            const isLockError =
                msg.includes('createSyncAccessHandle') ||
                msg.includes('Access Handles cannot be created');
            const isVfsError = msg.includes('Invalid VFS state');

            if (isVfsError || (isLockError && attempt === retries - 1)) {
                // Last resort: nuke the OPFS file directly, then reload the page
                console.warn('[DrizzleProvider] Unrecoverable DB error — wiping OPFS file and reloading.');
                try { await deleteDatabaseAsync('app.db'); } catch (_) { /* ignore */ }
                await forceDeleteOPFS('app.db');
                reloadOnce();
                // After scheduling reload, block indefinitely so the error UI doesn't flash
                await new Promise(() => { /* never resolves — page will reload */ });
            }

            if (isLockError) {
                console.warn(`[DrizzleProvider] OPFS lock held, retrying in ${delayMs}ms… (attempt ${attempt + 1}/${retries})`);
                await new Promise(resolve => setTimeout(resolve, delayMs));
                delayMs *= 2;
            } else {
                throw e;
            }
        }
    }
    throw new Error('Could not open database after multiple retries.');
}

function getOrInitDb(): Promise<DrizzleDb> {
    if (!_initPromise) {
        _initPromise = (async () => {
            const sqlite = await openWithRetry();
            const db = drizzle(sqlite, { schema });
            await migrate(db, migrations);
            return db;
        })().catch(e => {
            _initPromise = null;
            throw e;
        });
    }
    return _initPromise;
}

export async function closeDb(): Promise<void> {
    _initPromise = null;
    if (_sqliteDb) {
        await _sqliteDb.closeAsync();
        _sqliteDb = null;
    }
}

if (typeof module !== 'undefined' && (module as any).hot) {
    (module as any).hot.dispose(() => {
        closeDb();
    });
}

export function DrizzleProvider({ children, onReady }: { children: ReactNode; onReady: () => void }) {
    const [db, setDb] = useState<DrizzleDb | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;
        getOrInitDb()
            .then(resolvedDb => {
                if (active) {
                    setDb(resolvedDb);
                    onReady();
                }
            })
            .catch(e => {
                if (active) setError(e?.message ?? String(e));
            });
        return () => { active = false; };
    }, []);

    if (error) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Migration error: {error}</Text>
            </View>
        );
    }

    if (!db) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Loading database...</Text>
            </View>
        );
    }

    return (
        <DrizzleContext.Provider value={db}>
            {children}
        </DrizzleContext.Provider>
    );
}
