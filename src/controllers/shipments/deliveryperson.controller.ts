import { Request, Response } from "express";
import { DeliveryPerson, DeliveryPersonI } from "../../models/shipments/DeliveryPerson";

export class DeliveryPersonController {
  // Obtener todos los repartidores con estado "ACTIVE"
  public async getAllDeliveryPersons(req: Request, res: Response) {
    try {
      const deliveryPersons: DeliveryPersonI[] = await DeliveryPerson.findAll({
        where: { status: "ACTIVE" },
      });
      res.status(200).json({ deliveryPersons });
    } catch (error) {
      res.status(500).json({ error: "Error fetching delivery persons" });
    }
  }

  // Obtener un repartidor por ID
  public async getDeliveryPersonById(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const deliveryPerson = await DeliveryPerson.findOne({
        where: { id: pk, status: "ACTIVE" },
      });

      if (deliveryPerson) {
        res.status(200).json(deliveryPerson);
      } else {
        res.status(404).json({ error: "Delivery person not found or inactive" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching delivery person" });
    }
  }

  // Crear un nuevo repartidor
  public async createDeliveryPerson(req: Request, res: Response) {
    const { name, phone, status } = req.body;
    try {
      let body: DeliveryPersonI = {
        name,
        phone,
        status,
      };

      const newDeliveryPerson = await DeliveryPerson.create({ ...body });
      res.status(201).json(newDeliveryPerson);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Actualizar un repartidor
  public async updateDeliveryPerson(req: Request, res: Response) {
    const { id: pk } = req.params;
    const { name, phone, status } = req.body;
    try {
      let body: DeliveryPersonI = {
        name,
        phone,
        status,
      };

      const deliveryPersonExist = await DeliveryPerson.findOne({
        where: { id: pk, status: "ACTIVE" },
      });

      if (deliveryPersonExist) {
        await deliveryPersonExist.update(body, { where: { id: pk } });
        res.status(200).json(deliveryPersonExist);
      } else {
        res.status(404).json({ error: "Delivery person not found or inactive" });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Eliminar físicamente un repartidor
  public async deleteDeliveryPerson(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deliveryPersonToDelete = await DeliveryPerson.findByPk(id);

      if (deliveryPersonToDelete) {
        await deliveryPersonToDelete.destroy();
        res.status(200).json({ message: "Delivery person deleted successfully" });
      } else {
        res.status(404).json({ error: "Delivery person not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting delivery person" });
    }
  }

  // Eliminación lógica: marcar como "INACTIVE"
  public async deleteDeliveryPersonAdv(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const deliveryPersonToUpdate = await DeliveryPerson.findOne({
        where: { id: pk, status: "ACTIVE" },
      });

      if (deliveryPersonToUpdate) {
        await deliveryPersonToUpdate.update({ status: "INACTIVE" });
        res.status(200).json({ message: "Delivery person marked as inactive" });
      } else {
        res.status(404).json({ error: "Delivery person not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error marking delivery person as inactive" });
    }
  }
}
