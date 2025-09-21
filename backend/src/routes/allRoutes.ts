import express from "express";
import authRoute from "./auth.route";

const allRoutes = express.Router();

allRoutes.use('/lms/api/v1/user', authRoute);

allRoutes.use('/lms/api/v1/', (req,res)=>{
    res.status(200).send({
        message : "Serving base route"
    })
})

export default allRoutes;