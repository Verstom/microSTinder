import 'dotenv/config';
import { defineConfig } from 'prisma/config';

// Configuración de Prisma para users-service
// Base de datos: users_db
// Esquema:       prisma/schema.prisma
export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
