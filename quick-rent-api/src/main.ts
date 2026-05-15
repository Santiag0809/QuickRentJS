import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // (MethodArgumentNotValidException en Spring)
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, 
    forbidNonWhitelisted: true, 
    transform: true, // Convierte los tipos (ej. string a number)
  }));

  // 2. Puerto de escucha
  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  
  console.log(`🚀 QuickRent API corriendo en: http://localhost:${port}`);
}

bootstrap();
