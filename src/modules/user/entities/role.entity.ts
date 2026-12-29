import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../../../generated/prisma/client';
import { Expose } from 'class-transformer';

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
