import express from "express"
import cors from "cors"
import router from "./routes/auth.routes.js"
import errorMiddleware from "./middleware/error.middleware.js"
import cookieParser from "cookie-parser"
import categoryRouter from "./routes/category.routes.js"
import documentRouter from "./routes/document.routes.js"
const app =express()

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}))

app.use(express.json())

app.use(cookieParser())

app.use("/api/auth",router)

app.use("/api/categories", categoryRouter)

app.get('/health',(req,res)=>{

  
    res.status(200).send("SmartDoc API is running")
})

app.use("/api/documents", documentRouter)

app.use(errorMiddleware)

export default app