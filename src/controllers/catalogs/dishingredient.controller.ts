import { Request, Response } from "express";
import { DishIngredient } from "../../models/catalogs/DishIngredient";

export class DishIngredientController {
  // Obtener todos los registros
  public async getAllDishIngredients(req: Request, res: Response) {
    try {
      const data = await DishIngredient.findAll({ where: { status: "ACTIVE" } });
      res.status(200).json(data);
    } catch (error) {
      res.status(500).json({ message: "Error retrieving records", error });
    }
  }

  // Obtener por ID
  public async getDishIngredientById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = await DishIngredient.findByPk(id);
      if (data) res.status(200).json(data);
      else res.status(404).json({ message: "Record not found" });
    } catch (error) {
      res.status(500).json({ message: "Error retrieving record", error });
    }
  }

  // Crear
  public async createDishIngredient(req: Request, res: Response) {
    try {
      const newRecord = await DishIngredient.create(req.body);
      res.status(201).json(newRecord);
    } catch (error) {
      res.status(500).json({ message: "Error creating record", error });
    }
  }

  // Actualizar
  public async updateDishIngredient(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const [updated] = await DishIngredient.update(req.body, { where: { id } });
      if (updated) res.status(200).json({ message: "Record updated successfully" });
      else res.status(404).json({ message: "Record not found" });
    } catch (error) {
      res.status(500).json({ message: "Error updating record", error });
    }
  }

  // Eliminar físicamente
  public async deleteDishIngredient(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await DishIngredient.destroy({ where: { id } });
      if (deleted) res.status(200).json({ message: "Record deleted successfully" });
      else res.status(404).json({ message: "Record not found" });
    } catch (error) {
      res.status(500).json({ message: "Error deleting record", error });
    }
  }

  // Eliminar lógicamente
  public async deleteDishIngredientAdv(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const record = await DishIngredient.findByPk(id);
      if (record && record.status === "ACTIVE") {
        await record.update({ status: "INACTIVE" });
        res.status(200).json({ message: "Record marked as inactive" });
      } else {
        res.status(404).json({ message: "Record not found or already inactive" });
      }
    } catch (error) {
      res.status(500).json({ message: "Error marking record inactive", error });
    }
  }
}
