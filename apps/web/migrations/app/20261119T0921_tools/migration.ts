#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/13ea6b6a6b743e62abb94ef78001522db81c49311c03b53a87ef9b7840ee6722/contract';
import startContract from '../../snapshots/13ea6b6a6b743e62abb94ef78001522db81c49311c03b53a87ef9b7840ee6722/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/e0253245ddddb07ad61c0f39968aeb70811a5130982637d1bc4cc3bc60cf2302/contract';
import endContract from '../../snapshots/e0253245ddddb07ad61c0f39968aeb70811a5130982637d1bc4cc3bc60cf2302/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'tools',
        columns: [
          col('created_at', 'timestamptz', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
          col('enabled', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('persona_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updated_at', 'timestamptz', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'tools',
        constraint: 'tools_persona_id_name_key',
        columns: ['persona_id', 'name'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'tools',
        index: 'tools_persona_id_idx_840c67e2',
        columns: ['persona_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'tools',
        foreignKey: {
          name: 'tools_persona_id_fkey',
          columns: ['persona_id'],
          references: { schema: 'public', table: 'personas', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
