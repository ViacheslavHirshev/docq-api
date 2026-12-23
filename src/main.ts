import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	app.enableShutdownHooks();
	app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

	const port = process.env.PORT;
	await app.listen(port ?? 3000);
}
void bootstrap();
