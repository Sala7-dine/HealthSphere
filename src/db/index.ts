// Database is now initialized via DrizzleProvider (see src/db/DrizzleProvider.tsx)
// Use the `useDb()` hook to access the drizzle instance inside React components.
export * from './schema';
export { useDb, DrizzleProvider } from './DrizzleProvider';
