import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { configureApp } from './setup';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  configureApp(app, config.get<string>('CORS_ORIGINS', '').split(',').map((s) => s.trim()));

  const doc = new DocumentBuilder().setTitle('Smart Restaurant API').setVersion('0.1.0').addBearerAuth().build();
  SwaggerModule.setup('api/docs', app, SwaggerModule.createDocument(app, doc));

  const port = config.get<number>('API_PORT', 4000);
  await app.listen(port);
  console.log(`API running on http://localhost:${port}/api/v1  |  docs: http://localhost:${port}/api/docs`);
}
bootstrap();
