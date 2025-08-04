
import mongoose from "mongoose";


export async function connectToDb(){
    try {
        await mongoose.connect(process.env.MONGOOSE_URI)
        console.log("db connect");
        
    } catch (error) {
        console.error(error);
        process.exit(1)
    }
}
