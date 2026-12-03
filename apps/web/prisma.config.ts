import { config } from 'dotenv';
import { definePrismaConfig } from 'prisma/config';
import { defineConfig as ormConfig, postgres17, postgresDriver } from '@prisma/orm-postgres/config';

config({ path: '.env.local', quiet: true });

export default definePrismaConfig({
  orm: ormConfig({
    contract: {
      path: "./prisma/contract.prisma",
      requiredCapabilities: [...postgres17, ...postgresDriver],
    },
    db: {
      connection: process.env['DATABASE_URL']!,
    },
  }),
});
