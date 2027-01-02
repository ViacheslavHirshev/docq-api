import { Module } from '@nestjs/common';
import { ApiModule } from './api/api.module';
import { ConfigModule } from '@nestjs/config';
import { NodeEnvironmentType } from './common/enums/env';
import { InfraModule } from './infra/infra.module';

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: `.env.${process.env.NODE_ENV ?? NodeEnvironmentType.Development}`,
		}),
		InfraModule,
		ApiModule,
	],
})
export class AppModule {}
