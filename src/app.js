import express from 'express';
import cors from "cors";
import {config} from "dotenv";
import morgan from "morgan";
import productRoutes from "./routes/product.routes.js";
import { configDB } from './config.js';
import mongoose from 'mongoose';
import { notFoundMiddleware } from './middlewares/notFound.middleware.js';
import { errorMiddleware } from './middlewares/error.middleware.js';



config();


const app = express();

mongoose.connect(configDB.mongoUri).then(() => {
    console.log('Mongodb connected.');
    console.log("Connected to:", mongoose.connection.name)
    console.log("Host:", mongoose.connection.host)
}).catch((e)=> {
    console.log('Mongodb error: ', e);
});


app.use(cors())
app.use(morgan("dev"));
app.use(express.json());

app.get('/', (req, res) => res.json({ message: "API is running."}));
app.use('/api/products', productRoutes);


app.use(notFoundMiddleware);
app.use(errorMiddleware);



const PORT=process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server active on port: ${PORT}`);

    console.log(configDB.mongoUri);
});