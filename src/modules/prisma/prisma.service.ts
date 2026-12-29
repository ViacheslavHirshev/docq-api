import {
	Injectable,
	Logger,
	OnModuleDestroy,
	OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma/client';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { Env } from '../../enums/env';

@Injectable()
export class PrismaService
	extends PrismaClient
	implements OnModuleInit, OnModuleDestroy
{
	readonly logger = new Logger(PrismaService.name);

	constructor(configService: ConfigService) {
		const adapter = new PrismaPg({
			connectionString: configService.getOrThrow<string>(Env.DATABASE_URL),
		});
		super({ adapter });
	}

	async onModuleInit() {
		try {
			await this.$connect();
			await this.$queryRaw`SELECT 1`;
			this.logger.log('Connection to database established');
		} catch (error) {
			this.logger.error('Failed to connect to database');
			throw error;
		}
	}

	async onModuleDestroy() {
		await this.$disconnect();
	}
}
