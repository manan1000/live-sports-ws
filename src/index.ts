import express, { type Request, type Response } from "express";

const PORT=Bun.env.PORT || 5000;
const app=express();
app.use(express.json());

app.get("/", (req:Request,res:Response)=>{
    res.send("Hellp from server");
});

app.listen(PORT,()=>{
    console.log(`Server listening on port ${PORT}`);
    
})