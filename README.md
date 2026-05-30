# NestJS Temporal Worker Template

A NestJS template for building [Temporal](https://temporal.io/) workers using the [`nest-temporal-host`](https://www.npmjs.com/package/nest-temporal-host) integration. Includes a working example with an Activity, a Workflow with signal and query handlers, and a Docker Compose setup for running a local Temporal server.

## Use This Template

```bash
npx degit BiliksuunSamuel/nest-temporal-worker-template my-temporal-worker
cd my-temporal-worker
npm install
```

## What's Included

- **NestJS** application context wired up as a Temporal worker
- **`nest-temporal-host`** for decorator-based Activity and Workflow registration
- Example `GreetingActivity` and `ExampleWorkflow` (with `@Signal` and `@Query`)
- Docker Compose with Temporal server, PostgreSQL, and Temporal UI
- Environment-based configuration via `TEMPORAL_URL`

## Project Structure

```
src/
├── activities/       # Temporal activities (@Activity decorator)
├── workflows/        # Temporal workflows (@Workflow, @Execute, @Signal, @Query)
├── configuration/    # App config (TEMPORAL_URL env var)
├── app.module.ts     # NestJS module with TemporalHostModule
├── main.ts           # App entry point
└── worker.ts         # Standalone worker bootstrap (alternative entry)
```

## Getting Started

### 1. Start the Temporal server

```bash
docker compose up -d
```

This starts:
- Temporal server on `localhost:7233`
- Temporal UI on [http://localhost:8080](http://localhost:8080)
- PostgreSQL on `localhost:5432`

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment (optional)

Create a `.env` file in the project root:

```env
TEMPORAL_URL=localhost:7233
```

Defaults to `localhost:7233` if not set.

### 4. Run the worker

```bash
# development
npm run start

# watch mode
npm run start:dev

# production
npm run start:prod
```

## Example Workflow

The included `ExampleWorkflow` demonstrates a human-in-the-loop approval pattern:

1. The workflow starts and waits for an `approve` signal (up to 30 seconds)
2. Once approved, it calls the `greet` activity and returns the result
3. The current status can be queried at any time via the `status` query

```typescript
// Trigger the workflow, send a signal, then query status using any Temporal client
```

## Adding Your Own Activities and Workflows

**Activity** — decorate a class with `@Activity()` and register it in `app.module.ts`:

```typescript
@Activity()
export class MyActivity {
  async doSomething(input: string): Promise<string> {
    return `result: ${input}`;
  }
}
```

**Workflow** — extend `TemporalWorkflow` and decorate methods:

```typescript
@Workflow()
export class MyWorkflow extends TemporalWorkflow {
  @Execute()
  async run(input: string): Promise<string> {
    // ...
  }

  @Signal('my-signal')
  onSignal(value: string): void { /* ... */ }

  @Query('my-query')
  getState(): string { return '...'; }
}
```

Export a `createWorkflow` factory from `src/workflows/index.ts` and add the activity to the `workers` array in `app.module.ts`.

## Scripts

```bash
npm run start        # Run the worker
npm run start:dev    # Run in watch mode
npm run start:prod   # Run compiled output
npm run build        # Compile TypeScript
npm run lint         # Lint and fix
npm run test         # Unit tests
npm run test:e2e     # E2E tests
npm run test:cov     # Test coverage
```

## Dependencies

| Package | Purpose |
|---|---|
| `nest-temporal-host` | NestJS + Temporal integration |
| `@temporalio/worker` | Temporal worker runtime |
| `@temporalio/client` | Temporal client for sending signals/queries |
| `@temporalio/workflow` | Workflow SDK (runs in isolated context) |
| `@nestjs/config` | Environment configuration |

## License

UNLICENSED
