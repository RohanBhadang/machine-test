const express=require("express");
const route= express.Router();

const {register,login,generateAccestoken,generateRefreshToken, refreshToken}=require("../controller/authController")

route.post("/register",register);
route.post("/login",login);
route.post("/refresh-token",refreshToken)

module.exports=route