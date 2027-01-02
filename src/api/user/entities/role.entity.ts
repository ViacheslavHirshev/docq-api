import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { Role } from '../../../generated/prisma/client';

export class RoleEntity implements Role {
	@ApiProperty()
	@Expose()
	id: number;

	@ApiProperty()
	@Expose()
	name: string;

	@ApiProperty()
	@Expose()
	createdAt: Date;
}
