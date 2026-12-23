import { Role } from '../../generated/prisma/client';

export class RoleEntity implements Role {
	name: string;
	id: number;
	createdAt: Date;
}
