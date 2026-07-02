import 'dotenv/config';
import { defineConfig } from 'prisma/config';

// Configuración de Prisma para matches-service
// Base de datos: matches_db
// Esquema:       prisma/schema.prisma
export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
