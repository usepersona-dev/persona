#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/dbc5db79f546d3928953c024581805d933e15b232079479e15686845407e3146/contract';
import startContract from '../../snapshots/dbc5db79f546d3928953c024581805d933e15b232079479e15686845407e3146/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/f294286ff4f19b86330ae713a9ea4e4e90a851b10bbd4c5f7192e29044594161/contract';
import endContract from '../../snapshots/f294286ff4f19b86330ae713a9ea4e4e90a851b10bbd4c5f7192e29044594161/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'runs',
        constraint: 'runs_link_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'schedules',
        constraint: 'schedules_link_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'triggers',
        constraint: 'triggers_link_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'webhooks',
        constraint: 'webhooks_link_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropIndex({ schema: 'public', table: 'runs', index: 'runs_link_id_idx_fdb33a76' }),
      this.dropColumn({ schema: 'public', table: 'runs', column: 'link_id' }),
      this.dropIndex({
        schema: 'public',
        table: 'schedules',
        index: 'schedules_link_id_idx_fdb33a76',
      }),
      this.dropColumn({ schema: 'public', table: 'schedules', column: 'link_id' }),
      this.dropIndex({
        schema: 'public',
        table: 'triggers',
        index: 'triggers_link_id_idx_fdb33a76',
      }),
      this.dropColumn({ schema: 'public', table: 'triggers', column: 'link_id' }),
      this.dropIndex({
        schema: 'public',
        table: 'webhooks',
        index: 'webhooks_link_id_idx_fdb33a76',
      }),
      this.dropColumn({ schema: 'public', table: 'webhooks', column: 'link_id' }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
