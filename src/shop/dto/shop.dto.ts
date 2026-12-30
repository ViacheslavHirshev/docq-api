import { OmitType, PartialType } from '@nestjs/swagger';
import { ShopEntity } from '../entities/shop.entity';

export class ShopDto extends ShopEntity {}

export class CreateShopDto extends OmitType(ShopEntity, [
	'id',
	'createdAt',
	'status',
] as const) {}

export class UpdateShopDto extends OmitType(PartialType(ShopEntity), [
	'id',
	'createdAt',
	'ownerId',
] as const) {}
