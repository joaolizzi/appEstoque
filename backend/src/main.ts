import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // joga fora campos que não estão no DTO
      forbidNonWhitelisted: true, // e avisa quando isso acontece
      transform: true, // converte "5" em 5 quando o DTO pede number
    }),
  );

  // Documentação em http://localhost:3000/docs (rotas agrupadas pelas tags)
  const config = new DocumentBuilder()
    .setTitle('API Estoque')
    .setDescription('Categorias, produtos e movimentações de estoque')
    .setVersion('1.0')
    .build();
  SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config));

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
