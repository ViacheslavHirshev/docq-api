import { ApiProperty } from '@nestjs/swagger';
import { Shop, ShopStatus } from '../../../generated/prisma/client';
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
	@ApiProperty({ type: String, description: 'Shop uuid' })
	@IsUUID()
	@Expose()
	id: string;

	@ApiProperty({ type: String, description: 'Shop name' })
	@MaxLength(40)
	@IsNotEmpty()
	@IsString()
	@Expose()
	name: string;

	@ApiProperty({ type: String, description: 'User owner uuid' })
	@IsUUID()
	@Expose()
	ownerId: string;

	@ApiProperty({
		type: String,
		description: 'Shop description',
		required: false,
	})
	@MaxLength(400)
	@IsNotEmpty()
	@IsString()
	@IsOptional()
	@Expose()
	description: string | null;

	@ApiProperty({
		enum: ShopStatus,
		enumName: 'ShopStatus',
		example: [ShopStatus.PENDING],
	})
	@IsEnum(ShopStatus)
	@Expose()
	status: ShopStatus;

	@ApiProperty({ type: String, description: 'City name' })
	@MaxLength(20)
	@IsNotEmpty()
	@IsString()
	@Expose()
	city: string;

	@ApiProperty({ type: String, description: 'Street name' })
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

	@ApiProperty({ type: String, description: 'Postal code (Ukraine only)' })
	@IsPostalCode('UA')
	@Expose()
	postCode: string;

	@ApiProperty({ readOnly: true })
	@Expose()
	createdAt: Date;
}
