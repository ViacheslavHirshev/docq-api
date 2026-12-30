import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateShopDto, ShopDto, UpdateShopDto } from './dto/shop.dto';
import { PrismaService } from '../prisma/prisma.service';
import { plainToInstance } from 'class-transformer';
import { Exceptions } from '../enums/exceptions';

@Injectable()
export class ShopService {
	constructor(private readonly prismaService: PrismaService) {}

	async create(dto: CreateShopDto) {
		await this.prismaService.shop.create({ data: dto });
	}

	async findAll(): Promise<ShopDto[]> {
		const shops = await this.prismaService.shop.findMany();
		return shops.map((shop) => plainToInstance(ShopDto, shop));
	}

	async findOne(id: string): Promise<ShopDto> {
		const shop = await this.prismaService.shop.findUnique({ where: { id } });
		if (!shop) throw new NotFoundException(Exceptions.SHOP_NOT_FOUND);
		return plainToInstance(ShopDto, shop);
	}

	async update(id: string, dto: UpdateShopDto) {
		return this.prismaService.shop.update({ where: { id }, data: dto });
	}
}
