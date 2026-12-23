import type { Sex as SexOrigin } from '../generated/prisma/enums';

export const Sex = { MALE: 'MALE', FEMALE: 'FEMALE' } as const satisfies {
	[V in SexOrigin]: V;
};

export type Sex = (typeof Sex)[keyof typeof Sex];
