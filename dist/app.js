import express, {} from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
const app = express();
app.use(express.json());
app.use(cors());
// middleware
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set("trust proxy", 1);
app.get('/', async (req, res) => {
    res.json({
        message: "Hello from Server"
    });
});
export default app;
//# sourceMappingURL=app.js.map