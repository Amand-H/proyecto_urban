import { Request, Response } from "express";
import { Ingredient, IngredientI } from "../../models/catalogs/Ingredient";

export class IngredientController {
  public async getAllIngredients(req: Request, res: Response) {
    try {
      const ingredients: IngredientI[] = await Ingredient.findAll({
        where: { status: "ACTIVE" },
      });
      res.status(200).json({ ingredients });
    } catch {
      res.status(500).json({ error: "Error fetching ingredients" });
    }
  }

  public async getIngredientById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const ingredient = await Ingredient.findOne({
        where: { id, status: "ACTIVE" },
      });
      ingredient
        ? res.status(200).json(ingredient)
        : res.status(404).json({ error: "Ingredient not found" });
    } catch {
      res.status(500).json({ error: "Error fetching ingredient" });
    }
  }

  public async createIngredient(req: Request, res: Response) {
    try {
      const { name, unit, stock, status } = req.body;
      const newIngredient = await Ingredient.create({
        name,
        unit,
        stock,
        status,
      });
      res.status(201).json(newIngredient);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public async updateIngredient(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name, unit, stock, status } = req.body;
      const ingredient = await Ingredient.findOne({
        where: { id, status: "ACTIVE" },
      });

      if (ingredient) {
        await ingredient.update({ name, unit, stock, status });
        res.status(200).json(ingredient);
      } else res.status(404).json({ error: "Ingredient not found or inactive" });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public async deleteIngredient(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const ingredient = await Ingredient.findByPk(id);
      if (ingredient) {
        await ingredient.destroy();
        res.status(200).json({ message: "Ingredient deleted" });
      } else res.status(404).json({ error: "Ingredient not found" });
    } catch {
      res.status(500).json({ error: "Error deleting ingredient" });
    }
  }

  public async deleteIngredientAdv(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const ingredient = await Ingredient.findOne({
        where: { id, status: "ACTIVE" },
      });
      if (ingredient) {
        await ingredient.update({ status: "INACTIVE" });
        res.status(200).json({ message: "Ingredient marked as inactive" });
      } else res.status(404).json({ error: "Ingredient not found" });
    } catch {
      res.status(500).json({ error: "Error marking ingredient inactive" });
    }
  }
}
