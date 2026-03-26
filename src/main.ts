import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  await app.listen(3001);   // ← Cambia a 3001 o cualquier otro puerto libre
  console.log(`Application is running on: http://localhost:3001`);
}
bootstrap();