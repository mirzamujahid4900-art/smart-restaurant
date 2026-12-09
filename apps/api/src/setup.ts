import { INestApplication, ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';

/** Shared by main.ts and tests so both run with identical security settings. */
export function configureApp(app: INestApplication, corsOrigins: string[]) {
  app.setGlobalPrefix('api/v1');
  app.use(helmet());
  app.enableCors({ origin: corsOrigins, credentials: true });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
}
