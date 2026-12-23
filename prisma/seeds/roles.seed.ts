import { PrismaClient } from '../../src/generated/prisma/client';

export async function seedRoles(prisma: PrismaClient) {
	await prisma.role.createMany({
		data: [{ name: 'user' }, { name: 'admin' }, { name: 'superadmin' }],
	});
}
