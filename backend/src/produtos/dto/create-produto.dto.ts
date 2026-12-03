import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class CreateProdutoDto {
  @ApiProperty({ example: 'Suco de Uva', minLength: 2 })
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  @IsString({ message: 'O nome precisa ser um texto' })
  @MinLength(2, { message: 'O nome precisa ter ao menos 2 letras' })
  nome!: string;

  @ApiProperty({ example: 6.0, description: 'Preço maior que zero' })
  @IsNotEmpty({ message: 'O preço é obrigatório' })
  @IsNumber({}, { message: 'O preço precisa ser um número' })
  @IsPositive({ message: 'O preço precisa ser maior que zero' })
  preco!: number;

  @ApiProperty({ example: 10, minimum: 0 })
  @IsNotEmpty({ message: 'A quantidade é obrigatória' })
  @IsInt({ message: 'A quantidade precisa ser um número inteiro' })
  @Min(0, { message: 'A quantidade não pode ser negativa' })
  quantidade!: number;

  @ApiProperty({ example: 1, description: 'Id de uma categoria existente' })
  @IsNotEmpty({ message: 'A categoria é obrigatória' })
  @IsInt({ message: 'O categoriaId precisa ser um número inteiro' })
  categoriaId!: number;
}
