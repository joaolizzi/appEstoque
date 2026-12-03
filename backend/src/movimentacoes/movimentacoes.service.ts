import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { TipoMovimentacao } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovimentacaoDto } from './dto/create-movimentacao.dto';

@Injectable()
export class MovimentacoesService {
  constructor(private prisma: PrismaService) {}

  listar() {
    // Mais recente primeiro; o id desempata movimentações no mesmo instante
    return this.prisma.movimentacao.findMany({
      orderBy: [{ criadoEm: 'desc' }, { id: 'desc' }],
      include: { produto: { include: { categoria: true } } },
    });
  }

  criar(dados: CreateMovimentacaoDto) {
    // $transaction: tudo o que usa "tx" aqui dentro é gravado junto.
    // Se qualquer passo lançar um erro, o Prisma desfaz o que já tinha feito.
    return this.prisma.$transaction(async (tx) => {
      const produto = await tx.produto.findUnique({
        where: { id: dados.produtoId },
      });
      if (!produto) {
        throw new NotFoundException(
          `Produto ${dados.produtoId} não encontrado`,
        ); // 404
      }

      // Entrada soma, saída subtrai. O "increment" faz a conta no próprio banco
      // (quantidade = quantidade + x) e trava a linha do produto até o fim da
      // transação: duas saídas ao mesmo tempo esperam uma pela outra.
      const variacao =
        dados.tipo === TipoMovimentacao.ENTRADA
          ? dados.quantidade
          : -dados.quantidade;

      const atualizado = await tx.produto.update({
        where: { id: produto.id },
        data: { quantidade: { increment: variacao } },
      });

      // Saída maior que o estoque: o erro faz o $transaction desfazer o update
      if (atualizado.quantidade < 0) {
        const disponivel = atualizado.quantidade + dados.quantidade;
        throw new BadRequestException(
          `Estoque insuficiente. Disponível: ${disponivel}, solicitado: ${dados.quantidade}`,
        ); // 400
      }

      return tx.movimentacao.create({
        data: dados,
        include: { produto: { include: { categoria: true } } },
      });
    });
  }
}
