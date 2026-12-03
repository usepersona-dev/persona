#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/43328d5d96a9fe7127d412253ea1c659da779c727fe69e0d48ad1eb198a623db/contract';
import endContract from '../../snapshots/43328d5d96a9fe7127d412253ea1c659da779c727fe69e0d48ad1eb198a623db/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/f95c5186d9b516c245298586891ef3a0e96831fad959a3179d9f62bca39a4c4a/contract';
import startContract from '../../snapshots/f95c5186d9b516c245298586891ef3a0e96831fad959a3179d9f62bca39a4c4a/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'usage',
        column: col('image', 'jsonb', { codecRef: { codecId: 'pg/jsonb@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'usage',
        column: col('speech', 'jsonb', { codecRef: { codecId: 'pg/jsonb@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'usage',
        column: col('transcription', 'jsonb', { codecRef: { codecId: 'pg/jsonb@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'usage',
        column: col('video', 'jsonb', { codecRef: { codecId: 'pg/jsonb@1' } }),
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'usage',
        constraint: 'usage_image_shape_b1f49dfc',
        expression: sql`"image" IS NULL OR jsonb_path_match("image", 'strict $.type() == "null" || ($.type() == "object" && exists($.keyvalue() ? (@.key == "images" && (@.value.type() == "number"))) && exists($.keyvalue() ? (@.key == "inputTokens" && (@.value.type() == "number"))) && exists($.keyvalue() ? (@.key == "marketCost" && (@.value.type() == "string"))) && exists($.keyvalue() ? (@.key == "model" && (@.value.type() == "string"))) && exists($.keyvalue() ? (@.key == "reasoningTokens" && (@.value.type() == "number"))) && exists($.keyvalue() ? (@.key == "size" && (@.value.type() == "string"))) && !exists($.keyvalue() ? (@.key != "images" && @.key != "inputTokens" && @.key != "marketCost" && @.key != "model" && @.key != "reasoningTokens" && @.key != "size")))') IS TRUE`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'usage',
        constraint: 'usage_speech_shape_36ed271e',
        expression: sql`"speech" IS NULL OR jsonb_path_match("speech", 'strict $.type() == "null" || ($.type() == "object" && exists($.keyvalue() ? (@.key == "characters" && (@.value.type() == "number"))) && exists($.keyvalue() ? (@.key == "marketCost" && (@.value.type() == "string"))) && exists($.keyvalue() ? (@.key == "model" && (@.value.type() == "string"))) && !exists($.keyvalue() ? (@.key != "characters" && @.key != "marketCost" && @.key != "model")))') IS TRUE`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'usage',
        constraint: 'usage_transcription_shape_8c236982',
        expression: sql`"transcription" IS NULL OR jsonb_path_match("transcription", 'strict $.type() == "null" || ($.type() == "object" && exists($.keyvalue() ? (@.key == "marketCost" && (@.value.type() == "string"))) && exists($.keyvalue() ? (@.key == "model" && (@.value.type() == "string"))) && exists($.keyvalue() ? (@.key == "seconds" && (@.value.type() == "string"))) && !exists($.keyvalue() ? (@.key != "marketCost" && @.key != "model" && @.key != "seconds")))') IS TRUE`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'usage',
        constraint: 'usage_video_shape_ff1e03c5',
        expression: sql`"video" IS NULL OR jsonb_path_match("video", 'strict $.type() == "null" || ($.type() == "object" && exists($.keyvalue() ? (@.key == "audio" && (@.value.type() == "boolean"))) && exists($.keyvalue() ? (@.key == "marketCost" && (@.value.type() == "string"))) && exists($.keyvalue() ? (@.key == "model" && (@.value.type() == "string"))) && exists($.keyvalue() ? (@.key == "resolution" && (@.value.type() == "string"))) && exists($.keyvalue() ? (@.key == "seconds" && (@.value.type() == "number"))) && !exists($.keyvalue() ? (@.key != "audio" && @.key != "marketCost" && @.key != "model" && @.key != "resolution" && @.key != "seconds")))') IS TRUE`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
