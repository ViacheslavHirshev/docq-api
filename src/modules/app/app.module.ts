import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from '../user/user.module';
import { NodeEnvironmentType } from '../../enums/env';

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: `.env.${process.env.NODE_ENV ?? NodeEnvironmentType.Development}`,
		}),
		UserModule,
	],
})
export class AppModule {}
