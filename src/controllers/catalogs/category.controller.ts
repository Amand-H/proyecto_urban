import { Request, Response } from "express";
import { Category, CategoryI } from "../../models/catalogs/Category";

export class CategoryController {
  public async getAllCategories(req: Request, res: Response) {
    try {
      const categories: CategoryI[] = await Category.findAll({
        where: { status: "ACTIVE" },
      });
      res.status(200).json({ categories });
    } catch {
      res.status(500).json({ error: "Error fetching categories" });
    }
  }

  public async getCategoryById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const category = await Category.findOne({ where: { id, status: "ACTIVE" } });
      category ? res.status(200).json(category)
               : res.status(404).json({ error: "Category not found" });
    } catch {
      res.status(500).json({ error: "Error fetching category" });
    }
  }

  public async createCategory(req: Request, res: Response) {
    try {
      const { name,  status } = req.body;
      const newCategory = await Category.create({ name,  status });
      res.status(201).json(newCategory);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public async updateCategory(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name,  status } = req.body;
      const category = await Category.findOne({ where: { id, status: "ACTIVE" } });

      if (category) {
        await category.update({ name,  status });
        res.status(200).json(category);
      } else res.status(404).json({ error: "Category not found or inactive" });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public async deleteCategory(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const category = await Category.findByPk(id);
      if (category) {
        await category.destroy();
        res.status(200).json({ message: "Category deleted" });
      } else res.status(404).json({ error: "Category not found" });
    } catch {
      res.status(500).json({ error: "Error deleting category" });
    }
  }

  public async deleteCategoryAdv(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const category = await Category.findOne({ where: { id, status: "ACTIVE" } });
      if (category) {
        await category.update({ status: "INACTIVE" });
        res.status(200).json({ message: "Category marked as inactive" });
      } else res.status(404).json({ error: "Category not found" });
    } catch {
      res.status(500).json({ error: "Error marking category inactive" });
    }
  }
}
