import { ApiProperty } from '@nestjs/swagger';
import { TipoMovimentacao } from '@prisma/client';
import { IsEnum, IsInt, IsNotEmpty, Min } from 'class-validator';

export class CreateMovimentacaoDto {
  @ApiProperty({ example: 1, description: 'Id de um produto existente' })
  @IsNotEmpty({ message: 'O produto é obrigatório' })
  @IsInt({ message: 'O produtoId precisa ser um número inteiro' })
  produtoId!: number;

  // O enum vem do próprio Prisma (schema.prisma), então só aceita ENTRADA ou SAIDA
  @ApiProperty({ enum: TipoMovimentacao, example: TipoMovimentacao.ENTRADA })
  @IsNotEmpty({ message: 'O tipo é obrigatório' })
  @IsEnum(TipoMovimentacao, { message: 'O tipo precisa ser ENTRADA ou SAIDA' })
  tipo!: TipoMovimentacao;

  @ApiProperty({ example: 10, minimum: 1 })
  @IsNotEmpty({ message: 'A quantidade é obrigatória' })
  @IsInt({ message: 'A quantidade precisa ser um número inteiro' })
  @Min(1, { message: 'A quantidade precisa ser maior que zero' })
  quantidade!: number;
}
