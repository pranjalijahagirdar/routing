import { ProductsDashboardComponent } from "../products-dashboard/products-dashboard.component";
import { FairsComponent } from "../fairs/fairs.component";
import { RouterModule, Routes } from "@angular/router";
import { HomeDashboardComponent } from "../home-dashboard/home-dashboard.component";
import { UsersDashboardComponent } from "../users-dashboard/users-dashboard.component";
import { NgModule } from "@angular/core";

const routes : Routes=[
    {
        path: 'home', //BASE_URL/home
        component:HomeDashboardComponent
    },
    {
        path: '', //BASE_URL
        redirectTo:'home',
        pathMatch:'full'
    },
    {
        path: 'users', //BASE_URL/users
        component:UsersDashboardComponent
    },
    {
        path: 'products', //BASE_URL/products
        component:ProductsDashboardComponent
    },
    {
        path: 'fairs', //BASE_URL/fairs
        component:FairsComponent
    },
];

@NgModule({
    imports : [RouterModule.forRoot(routes)],
    exports : [RouterModule]
})
export class AppRoutingModule{

}

