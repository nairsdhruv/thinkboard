import express from "express"
import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
dotenv.config();
import cors from "cors";

const app = express();
const PORT = process.env.PORT ;


//middleware
app.use(cors({
    origin: "http://localhost:5173",
}));
app.use(express.json());//this middleware will parse the json bodies 
app.use(rateLimiter);
app.use((req, res, next) => {
    console.log('Req method is ' + req.method + ' and req url is ' + req.url);
    next();
    }
)


app.use("/api/notes", notesRoutes )


connectDB().then(()=> {
    app.listen(PORT, () =>{
    console.log(`Server started on port ${PORT}`);
});
});

// qcQ5221USXMlfX5n


// mongodb+srv://nairsdhruv_db_user:qcQ5221USXMlfX5n@cluster0.yo16ett.mongodb.net/?appName=Cluster0