import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CategoriasModule } from './categorias/categorias.module';
import { MovimentacoesModule } from './movimentacoes/movimentacoes.module';
import { PrismaModule } from './prisma/prisma.module';
import { ProdutosModule } from './produtos/produtos.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule, // global: entrega o PrismaService para todos os módulos
    CategoriasModule,
    ProdutosModule,
    MovimentacoesModule,
  ],
})
export class AppModule {}
