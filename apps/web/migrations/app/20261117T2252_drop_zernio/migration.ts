#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/13ea6b6a6b743e62abb94ef78001522db81c49311c03b53a87ef9b7840ee6722/contract';
import endContract from '../../snapshots/13ea6b6a6b743e62abb94ef78001522db81c49311c03b53a87ef9b7840ee6722/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/1fc977c4257dc0119fb55cb9bcb592a007bac669e9be879560c7973f7a4ebd77/contract';
import startContract from '../../snapshots/1fc977c4257dc0119fb55cb9bcb592a007bac669e9be879560c7973f7a4ebd77/contract.json' with { type: 'json' };
import { asNamespaceId } from '@prisma/orm-postgres/contract/types';
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropCheckConstraint({
        schema: 'public',
        table: 'links',
        constraint: 'links_channel_check_09e64f4c',
      }),
      this.dropTable({ schema: 'public', table: 'whatsapp_lines' }),
      this.removeStoredValue({
        schema: 'public',
        table: 'links',
        column: 'channel',
        value: 'whatsapp_v2',
        codecRef: { codecId: 'pg/text@1' },
        enumValue: { namespaceId: asNamespaceId('public'), enum: 'Channel', member: 'whatsapp_v2' },
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'links',
        constraint: 'links_channel_check_b321d83f',
        expression: sql`"channel" IN ('whatsapp', 'whatsapp_meta', 'telegram')`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
