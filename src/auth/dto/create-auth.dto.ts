import { IsEmail, IsInt, IsString, Length, Max, Min } from "class-validator";

export class registerDto {
    @IsString()
    @Length(3, 50)
    username: string;

    @IsEmail()
    @Length(10, 200)
    email: string;

    @IsString()
    @Length(8, 200)
    password: string;
}

export class loginDto {
    @IsEmail()
    @Length(10, 200)
    email: string;

    @IsString()
    @Length(8, 200)
    password: string;
}

export class verifyDto {
    @IsEmail()
    @Length(10, 200)
    email: string;

    @IsInt()
    @Min(100000)
    @Max(999999)
    otp: number;
}
