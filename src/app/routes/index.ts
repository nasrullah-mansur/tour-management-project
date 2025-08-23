import { Router } from "express";
import { UserRoutes } from "../modules/user/user.router";
import { AuthRoutes } from "../modules/auth/auth.route";

export const router = Router();

interface AppRoute {
    path: string;
    route: Router;
};

const moduleRoutes: AppRoute[] = [
    {
        path: "/user",
        route: UserRoutes
    },
    {
        path: "/auth",
        route: AuthRoutes
    }
];

moduleRoutes.forEach((route) => {
    router.use(route.path, route.route);
})