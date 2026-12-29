import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DoctorModule } from './modules/doctor/doctor.module';
import { UserModule } from './modules/user/user.module';
import { PatientModule } from './modules/patient/patient.module';
import { NodeEnvironmentType } from './enums/env';

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: `.env.${process.env.NODE_ENV ?? NodeEnvironmentType.Development}`,
		}),
		UserModule,
		DoctorModule,
		PatientModule,
	],
})
export class AppModule {}
