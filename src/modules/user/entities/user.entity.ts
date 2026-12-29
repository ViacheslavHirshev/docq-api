import { ApiProperty } from '@nestjs/swagger';
import { User } from '../../../generated/prisma/client';
import { Sex } from '../../../generated/prisma/enums';
import { Exclude, Expose, Type } from 'class-transformer';
import {
	IsDate,
	IsEmail,
	IsEnum,
	IsInt,
	IsNotEmpty,
	IsNumber,
	IsOptional,
	IsPhoneNumber,
	IsString,
	IsStrongPassword,
	IsUUID,
	Max,
} from 'class-validator';

export class UserEntity implements User {
	@ApiProperty({
		type: String,
		description: 'User uuid v4',
		example: 'b2fb4206-3a7f-4c10-b626-ad9d9d6f9825',
	})
	@IsUUID()
	@Expose()
	id: string;

	@ApiProperty({ type: String, description: 'First name', example: 'John' })
	@IsNotEmpty()
	@IsString()
	@Expose()
	firstName: string;

	@ApiProperty({ type: String, description: 'Last name', example: 'Doe' })
	@IsNotEmpty()
	@IsString()
	@Expose()
	lastName: string;

	@ApiProperty({
		type: String,
		description: 'Date of birth',
		example: '2000-12-28',
	})
	@Type(() => Date)
	@IsDate()
	@Expose()
	dateOfBirth: Date;

	@ApiProperty({
		type: String,
		description: 'Phone number',
		example: '+380673456789',
	})
	@IsPhoneNumber()
	@Expose()
	phone: string;

	@ApiProperty({
		type: String,
		description: 'Email address',
		example: 'johndoe@gmail.com',
	})
	@IsEmail()
	@Expose()
	email: string;

	@ApiProperty({ type: String, description: 'Password' })
	@IsStrongPassword({
		minLength: 8,
		minUppercase: 1,
		minSymbols: 1,
		minNumbers: 1,
		minLowercase: 1,
	})
	@Expose()
	password: string;

	@ApiProperty({
		type: String,
		description: 'Country name',
		example: 'Ukraine',
	})
	@IsNotEmpty()
	@IsString()
	@Expose()
	country: string;

	@ApiProperty({ type: String, description: 'City name', example: 'Kyiv' })
	@IsNotEmpty()
	@IsString()
	@Expose()
	city: string;

	@ApiProperty({
		type: String,
		description: 'State name',
		example: 'California',
		required: false,
	})
	@IsNotEmpty()
	@IsString()
	@IsOptional()
	@Expose()
	state: string | null;

	@ApiProperty({ type: String, description: 'Postal code', example: '02037' })
	@IsNotEmpty()
	@IsString()
	@Expose()
	postCode: string;

	@ApiProperty({
		type: String,
		description: 'Street name',
		example: 'Tarasa Shevchenka square',
	})
	@IsNotEmpty()
	@IsString()
	@Expose()
	street: string;

	@ApiProperty({ type: Number, description: 'Apartments number', example: 39 })
	@Max(1000)
	@IsNumber()
	@Expose()
	apartments: number;

	@ApiProperty({ type: Number, description: 'User role id', example: 1 })
	@IsInt()
	@Expose()
	roleId: number;

	@ApiProperty({ enum: Sex, enumName: 'Sex' })
	@IsEnum(Sex)
	@Expose()
	sex: Sex;

	@ApiProperty({
		type: Date,
		readOnly: true,
		description: 'User creation date',
		example: new Date(),
	})
	@Expose()
	createdAt: Date;

	@ApiProperty({
		type: Date,
		readOnly: true,
		description: 'User last update date',
		example: new Date(),
	})
	@Expose()
	updatedAt: Date;
}
