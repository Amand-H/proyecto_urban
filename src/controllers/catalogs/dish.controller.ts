import { Request, Response } from "express";
import { Dish, DishI } from "../../models/catalogs/Dish";

export class DishController {
  public async getAllDishes(req: Request, res: Response) {
    try {
      const dishes: DishI[] = await Dish.findAll({ where: { status: "ACTIVE" } });
      res.status(200).json({ dishes });
    } catch {
      res.status(500).json({ error: "Error fetching dishes" });
    }
  }

  public async getDishById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const dish = await Dish.findOne({ where: { id, status: "ACTIVE" } });
      dish ? res.status(200).json(dish)
           : res.status(404).json({ error: "Dish not found" });
    } catch {
      res.status(500).json({ error: "Error fetching dish" });
    }
  }

  public async createDish(req: Request, res: Response) {
    try {
      const { name, description, price, categoryId, status } = req.body;
      const newDish = await Dish.create({ name, description, price, categoryId, status });
      res.status(201).json(newDish);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public async updateDish(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name, description, price, categoryId, status } = req.body;
      const dish = await Dish.findOne({ where: { id, status: "ACTIVE" } });

      if (dish) {
        await dish.update({ name, description, price, categoryId, status });
        res.status(200).json(dish);
      } else res.status(404).json({ error: "Dish not found or inactive" });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public async deleteDish(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const dish = await Dish.findByPk(id);
      if (dish) {
        await dish.destroy();
        res.status(200).json({ message: "Dish deleted" });
      } else res.status(404).json({ error: "Dish not found" });
    } catch {
      res.status(500).json({ error: "Error deleting dish" });
    }
  }

  public async deleteDishAdv(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const dish = await Dish.findOne({ where: { id, status: "ACTIVE" } });
      if (dish) {
        await dish.update({ status: "INACTIVE" });
        res.status(200).json({ message: "Dish marked as inactive" });
      } else res.status(404).json({ error: "Dish not found" });
    } catch {
      res.status(500).json({ error: "Error marking dish inactive" });
    }
  }
}
