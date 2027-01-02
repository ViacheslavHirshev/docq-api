import {
	ConflictException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { CreateUserDto, UserDto } from './dto/user.dto';
import { plainToInstance } from 'class-transformer';
import { Exceptions } from '../enums/exceptions';
import { PrismaService } from '../prisma/prisma.service';
import { toHttpError } from '../common/prisma-errors';

@Injectable()
export class UserService {
	constructor(private readonly prismaService: PrismaService) {}

	async findAllUsersPaginated(): Promise<UserDto[]> {
		const users = await this.prismaService.user.findMany();
		return users.map((user) =>
			plainToInstance(UserDto, user, { excludeExtraneousValues: true }),
		);
	}

	async findUserById(id: string): Promise<UserDto> {
		const user = await this.prismaService.user.findUnique({ where: { id } });
		if (!user) throw new NotFoundException(Exceptions.USER_NOT_FOUND);
		return plainToInstance(UserDto, user, { excludeExtraneousValues: true });
	}

	async createUser(dto: CreateUserDto): Promise<UserDto> {
		try {
			const user = await this.prismaService.user.create({ data: dto });
			return plainToInstance(UserDto, user, { excludeExtraneousValues: true });
		} catch (error) {
			toHttpError(error);
			throw new ConflictException();
		}
	}
}
