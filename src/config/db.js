const mongoose=require("mongoose");
require ("dotenv").config();
const connectdb=async()=>{

    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("mongo connected succes fully ");

    } catch (error) {
        console.log(error.message);
        process.exit(1);
    
    }
}
module.exports=connectdb;