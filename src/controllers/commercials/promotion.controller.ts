import { Request, Response } from "express";
import { Promotion, PromotionI } from "../../models/commercials/Promotion";

export class PromotionController {
  // Obtener todas las promociones activas
  public async getAllPromotions(req: Request, res: Response) {
    try {
      const promotions: PromotionI[] = await Promotion.findAll({
        where: { status: "ACTIVE" },
      });
      res.status(200).json({ promotions });
    } catch (error) {
      res.status(500).json({ error: "Error fetching promotions" });
    }
  }

  // Obtener una promoción por ID
  public async getPromotionById(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const promotion = await Promotion.findOne({
        where: { id: pk, status: "ACTIVE" },
      });
      if (promotion) {
        res.status(200).json(promotion);
      } else {
        res.status(404).json({ error: "Promotion not found or inactive" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching promotion" });
    }
  }

  // Crear una nueva promoción
  public async createPromotion(req: Request, res: Response) {
    const { name, description, discount, status } = req.body;
    try {
      let body: PromotionI = {
        name,
        description,
        discount,
        status,
      };

      const newPromotion = await Promotion.create({ ...body });
      res.status(201).json(newPromotion);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Actualizar una promoción
  public async updatePromotion(req: Request, res: Response) {
    const { id: pk } = req.params;
    const { name, description, discount, status } = req.body;
    try {
      let body: PromotionI = {
        name,
        description,
        discount,
        status,
      };

      const promotionExist = await Promotion.findOne({
        where: { id: pk, status: "ACTIVE" },
      });

      if (promotionExist) {
        await promotionExist.update(body, { where: { id: pk } });
        res.status(200).json(promotionExist);
      } else {
        res.status(404).json({ error: "Promotion not found or inactive" });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Eliminar una promoción físicamente
  public async deletePromotion(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const promotionToDelete = await Promotion.findByPk(id);

      if (promotionToDelete) {
        await promotionToDelete.destroy();
        res.status(200).json({ message: "Promotion deleted successfully" });
      } else {
        res.status(404).json({ error: "Promotion not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting promotion" });
    }
  }

  // Eliminar una promoción lógicamente (status = INACTIVE)
  public async deletePromotionAdv(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const promotionToUpdate = await Promotion.findOne({
        where: { id: pk, status: "ACTIVE" },
      });

      if (promotionToUpdate) {
        await promotionToUpdate.update({ status: "INACTIVE" });
        res.status(200).json({ message: "Promotion marked as inactive" });
      } else {
        res.status(404).json({ error: "Promotion not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error marking promotion as inactive" });
    }
  }
}
