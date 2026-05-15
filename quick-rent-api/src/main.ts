import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  

  async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    // Esto activará la validación automática en todos los endpoints
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }));

    await app.listen(3000);
  }
  bootstrap();
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
