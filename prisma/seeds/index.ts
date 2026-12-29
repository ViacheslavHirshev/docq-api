import dotenv from 'dotenv';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../src/generated/prisma/client';
import { seedRoles } from './roles.seed';

dotenv.config({ path: `.env.${process.env.NODE_ENV ?? 'development'}` });

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const seeds = { roles: seedRoles };

type SeedName = keyof typeof seeds;

async function main() {
	const requestedSeeds = process.argv.slice(2);

	const unknownSeeds = requestedSeeds.filter(
		(arg) => !Object.keys(seeds).includes(arg),
	);
	if (unknownSeeds.length > 0) {
		throw new Error(
			`Unknown seeds: ${unknownSeeds.join(', ')}; Available seeds: ${Object.keys(seeds).join(', ')}`,
		);
	}

	const seedsToRun: SeedName[] =
		requestedSeeds.length === 0
			? (Object.keys(seeds) as SeedName[])
			: (requestedSeeds as SeedName[]);

	for (const seedName of Object.keys(seeds) as SeedName[]) {
		if (!seedsToRun.includes(seedName)) continue;
		console.log(`Seeding ${seedName}`);
		await seeds[seedName](prisma);
	}
}

main()
	.catch((e) => {
		console.error(e);
		process.exit(1);
	})
	.finally(async () => {
		prisma.$disconnect;
	});
