import dotenv from "dotenv";
import {app, dbConnection} from "./connection";
import allRoutes from "./routes/allRoutes";
import cors from "cors";

dotenv.config();
app.use(cors({
  origin: "http://localhost:5173", // React app URL
}));
dbConnection();

app.use(allRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>{
    console.log("Server is running on PORT : ", PORT);
})