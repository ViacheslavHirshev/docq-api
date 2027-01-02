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
import {
	ApiConflictResponse,
	ApiCreatedResponse,
	ApiOkResponse,
	ApiOperation,
	ApiTags,
} from '@nestjs/swagger';
import { API_ROUTES } from '../../common/enums/api-routes';

@ApiTags(API_ROUTES.USER)
@Controller(API_ROUTES.USER)
export class UserController {
	constructor(private readonly userService: UserService) {}

	@ApiOperation({ summary: 'Get all users' })
	@ApiOkResponse({ type: [UserDto] })
	@Get()
	async findAll(): Promise<UserDto[]> {
		return this.userService.findAllUsersPaginated();
	}

	@ApiOperation({ summary: 'Get user by uuid' })
	@ApiOkResponse({ type: UserDto })
	@Get(':id')
	async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<UserDto> {
		return this.userService.findUserById(id);
	}

	@ApiOperation({ summary: 'Create new user' })
	@ApiCreatedResponse({ type: UserDto })
	@ApiConflictResponse({ description: 'Unique constraint is violated' })
	@Post()
	async create(@Body() dto: CreateUserDto) {
		return this.userService.createUser(dto);
	}
}
