#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/43328d5d96a9fe7127d412253ea1c659da779c727fe69e0d48ad1eb198a623db/contract';
import startContract from '../../snapshots/43328d5d96a9fe7127d412253ea1c659da779c727fe69e0d48ad1eb198a623db/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/1fc977c4257dc0119fb55cb9bcb592a007bac669e9be879560c7973f7a4ebd77/contract';
import endContract from '../../snapshots/1fc977c4257dc0119fb55cb9bcb592a007bac669e9be879560c7973f7a4ebd77/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropCheckConstraint({
        schema: 'public',
        table: 'usage',
        constraint: 'usage_image_shape_b1f49dfc',
      }),
      this.fillStoredKey({
        schema: 'public',
        table: 'usage',
        column: 'image',
        path: '$.outputTokens',
        value: 0,
        field: 'ImageUsage.outputTokens',
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'usage',
        constraint: 'usage_image_shape_2e146052',
        expression: sql`"image" IS NULL OR jsonb_path_match("image", 'strict $.type() == "null" || ($.type() == "object" && exists($.keyvalue() ? (@.key == "images" && (@.value.type() == "number"))) && exists($.keyvalue() ? (@.key == "inputTokens" && (@.value.type() == "number"))) && exists($.keyvalue() ? (@.key == "marketCost" && (@.value.type() == "string"))) && exists($.keyvalue() ? (@.key == "model" && (@.value.type() == "string"))) && exists($.keyvalue() ? (@.key == "outputTokens" && (@.value.type() == "number"))) && exists($.keyvalue() ? (@.key == "reasoningTokens" && (@.value.type() == "number"))) && exists($.keyvalue() ? (@.key == "size" && (@.value.type() == "string"))) && !exists($.keyvalue() ? (@.key != "images" && @.key != "inputTokens" && @.key != "marketCost" && @.key != "model" && @.key != "outputTokens" && @.key != "reasoningTokens" && @.key != "size")))') IS TRUE`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
