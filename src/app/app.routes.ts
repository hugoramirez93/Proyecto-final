import { Routes } from "@angular/router";
import { ShopComponent } from "./pages/shop/shop.component";
import { AdminComponent } from "./pages/admin/admin.component";

export const routes: Routes = [
  { path: "", redirectTo: "shop", pathMatch: "full" },
  { path: "shop", component: ShopComponent },
  { path: "admin", component: AdminComponent },
];
