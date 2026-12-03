# Migrations and Seeds — Examples

These versions omit ORM imports and types. The originals are in the persistence stack skill, in `references/api-migrations.md`.

## Migration

```typescript
// src/shared/infrastructure/persistence/migrations/Migration202605230526271779506787479.ts

export class Migration202605230526271779506787479 {
  name = 'Migration202605230526271779506787479';

  public async up(db): Promise<void> {
    await db.query(`
      CREATE TABLE "products" (
        "id"         UUID        NOT NULL,
        "name" VARCHAR     NOT NULL,
        "created_at" TIMESTAMP   NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP   NOT NULL DEFAULT now(),
        CONSTRAINT "PK_products" PRIMARY KEY ("id")
      )
    `);
  }

  public async down(db): Promise<void> {
    await db.query(`DROP TABLE IF EXISTS "products"`);
  }
}
```

## Seeds

In this example, the adapter exposes `db.target` as the resolved host, port and database used by `initialize()`. Reject unknown or overridden connection settings before opening the connection. Adapt the allowlist and non-privileged role to the project.

```typescript
// src/shared/infrastructure/persistence/seeds/local-demo.seed.ts

export const DEMO_USER_ID = '00000000-0000-4000-a000-000000000001';
export const DEMO_EMAIL = 'demo@local.dev';

export async function seedLocalDemo(db): Promise<void> {
  // The email column has a matching unique constraint.
  await db.query(
    `INSERT INTO users (id, email, nickname, role, created_at, updated_at)
     VALUES ($1, $2, 'demo', 'reader', NOW(), NOW())
     ON CONFLICT (email) DO NOTHING`,
    [DEMO_USER_ID, DEMO_EMAIL],
  );

  process.stdout.write(`Local demo seed complete.\n`);
}
```

```typescript
// src/shared/infrastructure/persistence/seeds/run-local-seeds.ts
import { db } from '../persistence.config.js';
import { seedLocalDemo } from './local-demo.seed.js';

async function run(): Promise<void> {
  const target = db.target;
  const localEnvironment = ['development', 'test'].includes(process.env.NODE_ENV ?? '');
  const localHost = ['127.0.0.1', '::1'].includes(target.host ?? '');
  const localPort = target.port === 5432 || target.port === 5433;
  const disposableDatabase = ['myapp_local', 'myapp_test'].includes(target.database ?? '');
  if (!localEnvironment || !localHost || !localPort || !disposableDatabase) {
    throw new Error('Local demo seeds require a disposable local or test database.');
  }

  await db.initialize();
  try {
    await db.runMigrations();
    await seedLocalDemo(db);
  } finally {
    await db.destroy();
  }
}

run().catch((error: unknown) => {
  process.stderr.write(`Local seed failed: ${String(error)}\n`);
  process.exit(1);
});
```
