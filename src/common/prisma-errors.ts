import { Prisma } from '../generated/prisma/client';

export function toHttpError(e: unknown) {
	if (!(e instanceof Prisma.PrismaClientKnownRequestError)) {
		return e;
	}

	if (e.code === 'P2002') {
		const meta = e.meta;
		console.log(meta);
	}
}
