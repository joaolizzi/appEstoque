import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProdutoDto } from './dto/create-produto.dto';

@Injectable()
export class ProdutosService {
  constructor(private prisma: PrismaService) {}

  listar() {
    // include: traz junto os dados da categoria (id e nome) de cada produto
    return this.prisma.produto.findMany({
      orderBy: { nome: 'asc' },
      include: { categoria: true },
    });
  }

  async buscarUm(id: number) {
    const produto = await this.prisma.produto.findUnique({
      where: { id },
      include: { categoria: true },
    });
    if (!produto) {
      throw new NotFoundException(`Produto ${id} não encontrado`); // 404
    }
    return produto;
  }

  async criar(dados: CreateProdutoDto) {
    const categoria = await this.prisma.categoria.findUnique({
      where: { id: dados.categoriaId },
    });
    if (!categoria) {
      throw new NotFoundException(
        `Categoria ${dados.categoriaId} não encontrada`,
      ); // 404
    }
    return this.prisma.produto.create({
      data: dados,
      include: { categoria: true },
    });
  }

  async remover(id: number) {
    await this.buscarUm(id); // 404 se não existir

    const totalMovimentacoes = await this.prisma.movimentacao.count({
      where: { produtoId: id },
    });
    if (totalMovimentacoes > 0) {
      throw new ConflictException(
        `O produto ${id} possui movimentações registradas e não pode ser removido`,
      ); // 409
    }

    return this.prisma.produto.delete({
      where: { id },
      include: { categoria: true },
    });
  }
}
