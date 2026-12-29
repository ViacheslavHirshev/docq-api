import {
	Body,
	Controller,
	Get,
	Param,
	ParseUUIDPipe,
	Post,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto, UserDto } from './dto/user.dto';

@Controller('user')
export class UserController {
	constructor(private readonly userService: UserService) {}

	@Get()
	async findAll(): Promise<UserDto[]> {
		return this.userService.findAllUsersPaginated();
	}

	@Get(':id')
	async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<UserDto> {
		return this.userService.findUserById(id);
	}

	@Post()
	async create(@Body() dto: CreateUserDto) {
		return this.userService.createUser(dto);
	}
}
