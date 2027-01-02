import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Env, NodeEnvironmentType } from './common/enums/env';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const configService = app.get(ConfigService);

	app.enableShutdownHooks();
	app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
	app.setGlobalPrefix('api');

	if (process.env.NODE_ENV === NodeEnvironmentType.Development) {
		const config = new DocumentBuilder()
			.setTitle('ecom-api')
			.setVersion('1.0')
			.build();

		const documentFactory = () => SwaggerModule.createDocument(app, config);
		SwaggerModule.setup('api', app, documentFactory);
	}

	const port = configService.getOrThrow<number>(Env.SERVER_PORT);
	await app.listen(port ?? 3000, () => {
		console.log(`The app is listening on port ${port ?? 3000}`);
	});
}
void bootstrap();
