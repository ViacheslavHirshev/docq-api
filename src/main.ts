import { NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app/app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { NodeEnvironmentType } from './enums/env';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	app.enableShutdownHooks();
	app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
	app.setGlobalPrefix('api');

	if (process.env.NODE_ENV === NodeEnvironmentType.Development) {
		const config = new DocumentBuilder()
			.setTitle('Docq-api')
			.setVersion('1.0')
			.build();

		const documentFactory = () => SwaggerModule.createDocument(app, config);
		SwaggerModule.setup('api', app, documentFactory);
	}

	const port = process.env.PORT;
	await app.listen(port ?? 3000);
}
void bootstrap();
