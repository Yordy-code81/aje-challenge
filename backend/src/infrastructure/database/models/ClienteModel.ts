import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../sequelize';
import { Cliente } from '../../../domain/entities/Cliente';

export class ClienteModel extends Model<Cliente> implements Cliente {
  public id!: number;
  public nombres!: string;
  public email!: string;
  public telefono!: string;
  public fecha_creacion!: Date;
  public estado!: number;
}

ClienteModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
    },
    nombres: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    telefono: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    fecha_creacion: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    estado: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
  },
  {
    sequelize,
    tableName: 'cliente',
    timestamps: false,
  }
);
