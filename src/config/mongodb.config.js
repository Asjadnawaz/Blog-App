import mongoose from "mongoose";


const ConnectDB = async () => {
    try {
        const mongo = await mongoose.connect(`${process.env.MONGODB_URL}blog-project`)
    } catch (error) {
        console.error("MongoDB Connection Error:", error.message)
        process.exit(1)
    }
}

export default ConnectDB;