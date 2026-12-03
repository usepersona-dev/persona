#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/e0253245ddddb07ad61c0f39968aeb70811a5130982637d1bc4cc3bc60cf2302/contract';
import startContract from '../../snapshots/e0253245ddddb07ad61c0f39968aeb70811a5130982637d1bc4cc3bc60cf2302/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/a851c7443a034a18047120ff0df94e35985064f53581fae36430c53430364e09/contract';
import endContract from '../../snapshots/a851c7443a034a18047120ff0df94e35985064f53581fae36430c53430364e09/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'tools',
        column: col('deferred', 'bool', {
          notNull: true,
          default: lit(false),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
