import { OmitType, PartialType } from '@nestjs/swagger';
import { UserEntity } from '../entities/user.entity';

export class UserDto extends OmitType(UserEntity, ['password'] as const) {}

export class CreateUserDto extends OmitType(UserEntity, ['id'] as const) {}

export class UpdateUserDto extends OmitType(PartialType(UserEntity), [
	'id',
	'email',
	'password',
	'createdAt',
	'updatedAt',
] as const) {}
