import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
} from "sequelize-typescript";

@Table({
  tableName: "books",
  timestamps: false,
})
export class Book extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  idBook!: number;

  @Column(DataType.INTEGER)
  createdBy!: number;

  @Column(DataType.STRING)
  title!: string;

  @Column(DataType.TEXT)
  description?: string;

  @Column(DataType.STRING)
  imageUrl?: string;

  @Column(DataType.STRING)
  authorFirstName!: string;

  @Column(DataType.STRING)
  authorLastName!: string;

  @Column(DataType.DECIMAL(10, 2))
  price!: number;

  @Column(DataType.DATE)
  createdAt!: Date;
}
