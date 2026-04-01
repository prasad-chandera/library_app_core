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
export default class User extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare idUser: number;

  
	@Column({
		type: DataType.STRING(128),
		allowNull: true
	})
	declare uid: string | null

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare firstName: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare emailId: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare lastName: string;

  @Column({
    type: DataType.STRING(500),
    allowNull: true,
  })
  declare profileImageUrl: string | null;

  @Column({
    type: DataType.STRING(50),
    allowNull: true,
  })
  declare gender: string | null;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  declare createdAt: Date;
}
