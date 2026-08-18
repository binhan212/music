-- Development-only permissions for Prisma Migrate's temporary shadow database.
-- Production must use a separate least-privilege migration workflow and `prisma migrate deploy`.
GRANT CREATE, DROP ON *.* TO 'piano_app'@'%';
FLUSH PRIVILEGES;