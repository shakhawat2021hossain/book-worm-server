import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.route.js";
import { genreRoutes } from "../modules/genre/genre.route.js";

export const router = Router()
const apiRoutes = [

    {
        path: '/auth',
        routes: authRoutes
    },
    {
        path: '/genre',
        routes: genreRoutes
    },
   
]

apiRoutes.forEach(route => router.use(route.path, route.routes))