import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { registerDto, verifyDto } from './dto/create-auth.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Auth } from './entities/auth.entity';
import * as bcrypt from "bcrypt"
import * as nodemailer from "nodemailer"

@Injectable()
export class AuthService {
  private transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "farruxzznn@gmail.com",
      pass: process.env.APP_KEY
    }
  })

  constructor(@InjectModel(Auth) private authModel: typeof Auth) { }
  async register(registerDto: registerDto): Promise<{ message: string }> {
    const { username, email, password } = registerDto

    const user = await this.authModel.findOne({ where: { email } })

    if (user) throw new BadRequestException("User already exists")

    const hashPassword = await bcrypt.hash(password, 12)

    const randomNumber = +Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join("")

    console.log(randomNumber);

    const otpTime = Date.now() + 120000


    await this.authModel.create({
      username,
      email, password: hashPassword, isVerified: false, otp: randomNumber, otpTime
    })

    await this.transporter.sendMail({
      from: "farruxzznn@gmail.com",
      to: email,
      subject: "Lesson",
      text: "LACOSTE",
      html: `<b>${randomNumber}</b>`
    })

    return { message: "Registered please check your email." }
  }

  async verify(verifyDto: verifyDto): Promise<{ message: string }> {
    const { email, otp } = verifyDto

    const user = await this.authModel.findOne({ where: { email } })

    if (user) throw new BadRequestException("User not found")

    return { message: "Registered please check your email." }
  }
}
