import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
} from "sequelize-typescript";


@Table({
  tableName: "users",
  timestamps: false,
})
export class User extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  idUser!: number;

  @Column(DataType.STRING)
  firstName!: string;

  @Column(DataType.STRING)
  emailId!: string;

  @Column(DataType.STRING)
  lastName!: string;

  @Column(DataType.STRING)
  profileImageUrl?: string;

  @Column(DataType.STRING)
  gender?: string;

  @Column(DataType.DATE)
  createdAt!: Date;
}
