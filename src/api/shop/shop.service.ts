import {
	ConflictException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { CreateShopDto, ShopDto, UpdateShopDto } from './dto/shop.dto';
import { PrismaService } from '../../infra/prisma/prisma.service';
import { plainToInstance } from 'class-transformer';
import { Exceptions } from '../../common/enums/exceptions';
import { toHttpError } from '../../common/prisma-errors';

@Injectable()
export class ShopService {
	constructor(private readonly prismaService: PrismaService) {}

	async findAll(): Promise<ShopDto[]> {
		const shops = await this.prismaService.shop.findMany();
		return shops.map((shop) =>
			plainToInstance(ShopDto, shop, { excludeExtraneousValues: true }),
		);
	}

	async findOne(id: string): Promise<ShopDto> {
		const shop = await this.prismaService.shop.findUnique({ where: { id } });
		if (!shop) throw new NotFoundException(Exceptions.SHOP_NOT_FOUND);
		return plainToInstance(ShopDto, shop, { excludeExtraneousValues: true });
	}

	async create(dto: CreateShopDto): Promise<ShopDto> {
		try {
			const shop = await this.prismaService.shop.create({ data: dto });
			return plainToInstance(ShopDto, shop, { excludeExtraneousValues: true });
		} catch (error) {
			toHttpError(error);
			throw new ConflictException();
		}
	}

	async update(id: string, dto: UpdateShopDto): Promise<ShopDto> {
		try {
			const shop = await this.prismaService.shop.update({
				where: { id },
				data: dto,
			});
			return plainToInstance(ShopDto, shop, { excludeExtraneousValues: true });
		} catch (error) {
			toHttpError(error);
			throw new ConflictException();
		}
	}
}
