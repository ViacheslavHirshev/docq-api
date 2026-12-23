import { User } from '../../generated/prisma/client';
import { Sex } from '../enums';

export class UserEntity implements User {
	id: string;
	firstName: string;
	lastName: string;
	dateOfBirth: string;
	phone: string;
	email: string;
	password: string;
	country: string;
	city: string;
	state: string | null;
	postCode: number;
	street: string;
	apartments: number;
	roleId: number;
	sex: Sex;
	createdAt: Date;
	updatedAt: Date;
}
