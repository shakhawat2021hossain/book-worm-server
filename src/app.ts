import express, { type Application, type Request, type Response } from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import { envVars } from "./app/config/env.js"
import { router } from "./app/routes/index.js"

const app: Application = express()


app.use(express.json())
app.use(
    cors()
);

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
app.set("trust proxy", 1);

app.get('/', (req: Request, res: Response) => {
    res.send({
        message: "Server is running..",
        environment: envVars.NODE_ENV,
        uptime: process.uptime().toFixed(2) + " sec",
        timeStamp: new Date().toISOString()
    })
});

app.use('/api', router)



export default app;