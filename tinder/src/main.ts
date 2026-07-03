import 'dotenv/config';
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  const port = process.env.PORT ? Number(process.env.PORT) : 3000;

  await app.listen(port);

  console.log(`🚀 API Gateway running on http://localhost:${port}`);
  console.log(`🔗 Users Service URL: ${process.env.USERS_SERVICE_URL || 'http://localhost:3001'}`);
  console.log(`🔗 Interactions Service URL: ${process.env.INTERACTIONS_SERVICE_URL || 'http://localhost:3002'}`);
  console.log(`🔗 Matches Service URL: ${process.env.MATCHES_SERVICE_URL || 'http://localhost:3003'}`);
  console.log(`🔗 Messages Service URL: ${process.env.MESSAGES_SERVICE_URL || 'http://localhost:3004'}`);
  console.log(`🔗 Subscriptions Service URL: ${process.env.SUBSCRIPTIONS_SERVICE_URL || 'http://localhost:3005'}`);
}

bootstrap();