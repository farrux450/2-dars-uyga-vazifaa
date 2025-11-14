export class registerDto {
    username: string;
    email: string;
    password: string;
}

export class verifyDto {
    email: string;
    otp: number;
}
