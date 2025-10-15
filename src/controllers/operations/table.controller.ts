import { Request, Response } from "express";
import { Table, TableI } from "../../models/operations/Table";

export class TableController {
  public async getAllTables(req: Request, res: Response) {
    try {
      const tables: TableI[] = await Table.findAll({ where: { status: "ACTIVE" } });
      res.status(200).json({ tables });
    } catch {
      res.status(500).json({ error: "Error fetching tables" });
    }
  }

  public async getTableById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const table = await Table.findOne({ where: { id, status: "ACTIVE" } });
      table
        ? res.status(200).json(table)
        : res.status(404).json({ error: "Table not found" });
    } catch {
      res.status(500).json({ error: "Error fetching table" });
    }
  }

  public async createTable(req: Request, res: Response) {
    try {
      const { number, capacity, status } = req.body;
      const newTable = await Table.create({ number, capacity, status });
      res.status(201).json(newTable);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public async updateTable(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { number, capacity, status } = req.body;
      const table = await Table.findOne({ where: { id, status: "ACTIVE" } });

      if (table) {
        await table.update({ number, capacity, status });
        res.status(200).json(table);
      } else res.status(404).json({ error: "Table not found or inactive" });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public async deleteTable(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const table = await Table.findByPk(id);
      if (table) {
        await table.destroy();
        res.status(200).json({ message: "Table deleted" });
      } else res.status(404).json({ error: "Table not found" });
    } catch {
      res.status(500).json({ error: "Error deleting table" });
    }
  }

  public async deleteTableAdv(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const table = await Table.findOne({ where: { id, status: "ACTIVE" } });
      if (table) {
        await table.update({ status: "INACTIVE" });
        res.status(200).json({ message: "Table marked as inactive" });
      } else res.status(404).json({ error: "Table not found" });
    } catch {
      res.status(500).json({ error: "Error marking table inactive" });
    }
  }
}
