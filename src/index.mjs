import express from "express";
import mongoose from "mongoose";
import userRouter from "./routes/userRoutes.mjs"

const app = express();
// This is to parse all the incoming json into req.body
app.use(express.json());
const PORT = 4300;

mongoose.connect("mongodb+srv://kojo8baah_db_user:p7atHskR7uFmoRZA@cluster0.rnlqia8.mongodb.net/Node7exercise?appName=Cluster0").then(() => {
  console.log("Connected to Mongodb")
}).catch((error) => {
  console.log(error)
})

app.use("/api/users", userRouter)









app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})