import { Column, Model, Table, DataType,} from "sequelize-typescript";

@Table({ tableName: "auth" })
export class Auth extends Model{

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    username: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    email: string;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    password: string;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false,
        allowNull: true
    })
    isVerified: boolean;

    @Column({
        type: DataType.INTEGER,
        allowNull: true
    })
    otp: number;

    @Column({
        type: DataType.BIGINT,
        allowNull: true
    })
    otpTime: number;
}
