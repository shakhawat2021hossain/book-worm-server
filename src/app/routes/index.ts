import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.route.js";
import { genreRoutes } from "../modules/genre/genre.route.js";
import { bookRoutes } from "../modules/book/book.route.js";
import { userRoutes } from "../modules/user/user.route.js";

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
    {
        path: '/book',
        routes: bookRoutes
    },
    {
        path: '/user',
        routes: userRoutes
    },
   
]

apiRoutes.forEach(route => router.use(route.path, route.routes))