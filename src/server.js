const express=require("express");
const connectdb=require("./config/db");
const authRouter=require("./routes/authRoutes")
const cors=require("cors")
const app=express();
app.use(express.json())
app.use(cors())
connectdb();

app.get('/health', (req, res) => {
    console.log("heakmalek")
  res.status(200).json({
    status: 'UP',
    timestamp: new Date().toISOString()
    
  }
);
});
app.use("/auth",authRouter)
const PORT=5000;

app.listen(PORT,()=>{
    console.log(`SErver is runniong on ${PORT}`)
})