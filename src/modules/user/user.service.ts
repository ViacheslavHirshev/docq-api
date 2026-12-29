import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto, UserDto } from './dto/user.dto';
import { Exceptions } from '../../enums/exceptions';
import { plainToInstance } from 'class-transformer';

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
		const user = await this.prismaService.user.create({ data: dto });
		return plainToInstance(UserDto, user, { excludeExtraneousValues: true });
	}
}
