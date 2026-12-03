#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/fb6c70a21ae58e5510f65447e326b640b1d9d4c1f8066c208489d517ef4548f5/contract';
import startContract from '../../snapshots/fb6c70a21ae58e5510f65447e326b640b1d9d4c1f8066c208489d517ef4548f5/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/f95c5186d9b516c245298586891ef3a0e96831fad959a3179d9f62bca39a4c4a/contract';
import endContract from '../../snapshots/f95c5186d9b516c245298586891ef3a0e96831fad959a3179d9f62bca39a4c4a/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropIndex({
        schema: 'public',
        table: 'usage',
        index: 'usage_session_id_at_idx_0d730bf2',
      }),
      this.dropColumn({ schema: 'public', table: 'usage', column: 'session_id' }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
