import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class CreateHotelDto {
  @ApiProperty({ example: 'Hyatt Regency Tashkent' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'Toshkent' })
  @IsString()
  @IsNotEmpty()
  city!: string;

  @ApiProperty({ example: 'Navoi ko‘chasi, 1A' })
  @IsString()
  @IsNotEmpty()
  address!: string;

  @ApiProperty({ example: 150 })
  @IsNumber()
  @Min(1)
  price_per_night!: number;

  @ApiPropertyOptional({ example: 20 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  available_rooms?: number;

  @ApiPropertyOptional({ example: 4.9 })
  @IsNumber()
  @Min(0)
  @Max(5)
  @IsOptional()
  rating?: number;
}