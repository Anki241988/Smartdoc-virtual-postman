import mongoose from "mongoose"

const MONGODB_URI=process.env.MONGODB_URI

async function connectDB (){

      if (!MONGODB_URI) {
        throw new Error("MONGODB_URI environment variable is missing")
    }

    try {
        await mongoose.connect(MONGODB_URI)

        console.log("mongo db connected successfully")


    } catch (error) {
       console.error("MongoDB connection failed")

       
        throw error
    }
}

export default connectDB