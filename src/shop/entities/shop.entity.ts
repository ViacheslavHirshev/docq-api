import { ApiProperty } from '@nestjs/swagger';
import { Shop, ShopStatus } from '../../generated/prisma/client';
import { Expose } from 'class-transformer';
import {
	IsEnum,
	IsInt,
	IsNotEmpty,
	IsOptional,
	IsPositive,
	IsPostalCode,
	IsString,
	IsUUID,
	MaxLength,
} from 'class-validator';

export class ShopEntity implements Shop {
	@ApiProperty()
	@IsUUID()
	@Expose()
	id: string;

	@ApiProperty()
	@MaxLength(40)
	@IsNotEmpty()
	@IsString()
	@Expose()
	name: string;

	@ApiProperty()
	@IsUUID()
	@Expose()
	ownerId: string;

	@ApiProperty()
	@MaxLength(400)
	@IsNotEmpty()
	@IsString()
	@IsOptional()
	@Expose()
	description: string | null;

	@ApiProperty()
	@IsEnum(ShopStatus)
	@Expose()
	status: ShopStatus;

	@ApiProperty()
	@MaxLength(20)
	@IsNotEmpty()
	@IsString()
	@Expose()
	city: string;

	@ApiProperty()
	@MaxLength(20)
	@IsNotEmpty()
	@IsString()
	@Expose()
	street: string;

	@ApiProperty({ type: Number, description: 'Building number' })
	@IsPositive()
	@IsInt()
	@Expose()
	building: number;

	@ApiProperty({ type: String, description: 'postal code (Ukraine only)' })
	@IsPostalCode('UA')
	@Expose()
	postCode: string;

	@ApiProperty({ readOnly: true })
	@Expose()
	createdAt: Date;
}
