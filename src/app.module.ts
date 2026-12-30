import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { NodeEnvironmentType } from './enums/env';
import { UserModule } from './user/user.module';
import { ShopModule } from './shop/shop.module';

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: `.env.${process.env.NODE_ENV ?? NodeEnvironmentType.Development}`,
		}),
		UserModule,
		ShopModule,
	],
})
export class AppModule {}
