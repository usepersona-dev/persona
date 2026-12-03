#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/dbc5db79f546d3928953c024581805d933e15b232079479e15686845407e3146/contract';
import endContract from '../../snapshots/dbc5db79f546d3928953c024581805d933e15b232079479e15686845407e3146/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/a851c7443a034a18047120ff0df94e35985064f53581fae36430c53430364e09/contract';
import startContract from '../../snapshots/a851c7443a034a18047120ff0df94e35985064f53581fae36430c53430364e09/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'links',
        column: col('reports', 'bool', {
          notNull: true,
          default: lit(true),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
