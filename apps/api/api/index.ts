import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { ConfigService } from '@nestjs/config';
import { configureApp } from '../src/setup';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ExpressAdapter } from '@nestjs/platform-express';
import express from 'express';

const server = express();
let isReady: Promise<void> | null = null;

async function bootstrap() {
  if (isReady) return isReady;
  isReady = (async () => {
    const app = await NestFactory.create(AppModule, new ExpressAdapter(server));
    const config = app.get(ConfigService);
    configureApp(
      app,
      config.get<string>('CORS_ORIGINS', '').split(',').map((s) => s.trim()),
    );
    const doc = new DocumentBuilder()
      .setTitle('Smart Restaurant API')
      .setVersion('0.1.0')
      .addBearerAuth()
      .build();
    SwaggerModule.setup('api/docs', app, SwaggerModule.createDocument(app, doc));
    await app.init();
  })();
  return isReady;
}

export default async function handler(req: any, res: any) {
  await bootstrap();
  server(req, res);
}