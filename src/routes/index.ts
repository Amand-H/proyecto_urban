import { Router, Application } from "express";
import { AuthRoutes } from "./authorization/auth"; // Add this import
// ======= 📦 Catálogos =======
import { CategoryRoutes } from "../routes/catalogs/category";
import { DishRoutes } from "../routes/catalogs/dish";
import { IngredientRoutes } from "../routes/catalogs/ingredient";
import { DishIngredientRoutes } from "../routes/catalogs/dishingredient";

// ======= 🧾 Operaciones =======
import { OrderRoutes } from "../routes/operations/order";
import { OrderDetailRoutes } from "../routes/operations/detail&order";
import { TableRoutes } from "../routes/operations/table";

// ======= 💰 Comerciales =======
import { PaymentRoutes } from "../routes/commercials/payment";
import { PromotionRoutes } from "../routes/commercials/promotion";

// ======= 🚚 Envíos =======
import { DeliveryRoutes } from "../routes/shipments/delivery";
import { DeliveryPersonRoutes } from "../routes/shipments/deliveryperson";
import { RefreshTokenRoutes } from "./authorization/refresh_token";
import { ResourceRoutes } from "./authorization/resource";
import { ResourceRoleRoutes } from "./authorization/resourceRole";
import { RoleRoutes } from "./authorization/role";
import { RoleUserRoutes } from "./authorization/role_user";
import { UserRoutes } from "./authorization/user";

export class Routes {
    // ======= Catálogos =======
    public categoryRoutes: CategoryRoutes = new CategoryRoutes();
    public dishRoutes: DishRoutes = new DishRoutes();
    public ingredientRoutes: IngredientRoutes = new IngredientRoutes();
    public dishIngredientRoutes: DishIngredientRoutes = new DishIngredientRoutes();

    // ======= Operaciones =======
    public orderRoutes: OrderRoutes = new OrderRoutes();
    public orderDetailRoutes: OrderDetailRoutes = new OrderDetailRoutes();
    public tableRoutes: TableRoutes = new TableRoutes();

    // ======= Comerciales =======
    public paymentRoutes: PaymentRoutes = new PaymentRoutes();
    public promotionRoutes: PromotionRoutes = new PromotionRoutes();

    // ======= Envíos =======
    public deliveryRoutes: DeliveryRoutes = new DeliveryRoutes();
    public deliveryPersonRoutes: DeliveryPersonRoutes = new DeliveryPersonRoutes();

    public userRoutes: UserRoutes = new UserRoutes();
    public roleRoutes: RoleRoutes = new RoleRoutes();
    public roleUserRoutes: RoleUserRoutes = new RoleUserRoutes();
    public refreshTokenRoutes: RefreshTokenRoutes = new RefreshTokenRoutes();
    public resourceRoutes: ResourceRoutes = new ResourceRoutes(); // Add ResourceRoutes
    public resourceRoleRoutes: ResourceRoleRoutes = new ResourceRoleRoutes(); // Add ResourceRoutes
    public authRoutes: AuthRoutes = new AuthRoutes(); // Add this line

}
