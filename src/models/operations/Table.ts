import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../database/db";

export interface TableI {
  id?: number;
  number: number;
  capacity: number;
  status?: "ACTIVE" | "INACTIVE";
}

export class Table extends Model<TableI> implements TableI {
  public id!: number;
  public number!: number;
  public capacity!: number;
  public status!: "ACTIVE" | "INACTIVE";
}

Table.init(
  {
    number: { type: DataTypes.INTEGER, allowNull: false },
    capacity: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.ENUM("ACTIVE", "INACTIVE"), defaultValue: "ACTIVE" },
  },
  {
    sequelize,
    modelName: "Table",
    tableName: "tables",
    timestamps: false,
  }
);
