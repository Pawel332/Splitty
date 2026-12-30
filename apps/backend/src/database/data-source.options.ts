import { join } from "node:path";
import type { DataSourceOptions } from "typeorm";

export function buildDataSourceOptions(env: NodeJS.ProcessEnv = process.env): DataSourceOptions {
    return {
        type: 'postgres',
        host: env.DB_HOST ?? 'localhost',
        port: Number(env.DB_PORT ?? 5432),
        username: env.DB_USER ?? 'splitty',
        password: env.DB_PASSWORD ?? 'splitty',
        database: env.DB_NAME ?? 'splitty',
        entities: [join(import.meta.dirname, '..', '**', '*.entity.js')],
        migrations: [join(import.meta.dirname, 'migrations', '*.js')],
        synchronize: false,
    };
}