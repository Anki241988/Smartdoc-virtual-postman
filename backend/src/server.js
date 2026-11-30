import app from "./app.js"
import connectDB from "./config/db.js"

const PORT=process.env.PORT || 8080



async function startServer(){

    try {

await  connectDB()

   const server= app.listen(PORT,"0.0.0.0",()=>{
    console.log(`server listening on port ${PORT}`)
})

  server.on("error", (error) => {
            console.error("SmartDoc server error:", error.code)
            process.exit(1)
        })
        
    } catch (error) {
        console.error("SmartDoc server startup failed")
      process.exitCode = 1
    }

}

startServer()