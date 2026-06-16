const jwt = require("jsonwebtoken");
const User = require("../model/User");
const bcrypt = require("bcryptjs");
require("dotenv").config();


const generateAccestoken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      name: user.name,
      email: user.email,
    },
    process.env.ACCESS_TOKEN_SECRET,
    console.log(process.env.ACCESS_TOKEN_SECRET),
    {
      expiresIn: "1m",
    }
  );
};


const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      name: user.name,
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: "7d",
    }
  );
};


const register = async (req, res) => {
  try {
    console.log("REGISTER HIT");
    console.log(req.body);

    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });

    if (existing) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashpassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashpassword,
    });

    return res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Register failed",
      error: error.message,
    });
  }
};


const login = async (req, res) => {
  try {
    console.log("LOGIN HIT");

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const accessToken = generateAccestoken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshToken = refreshToken;
    await user.save();

    return res.status(200).json({
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Login failed",
      error: error.message,
    });
  }
};


const refreshToken = async (req, res) => {
  try {
    const token = req.body.refreshToken;

    if (!token) {
      return res.status(400).json({
        message: "Refresh token required",
      });
    }

    const user = await User.findOne({
      refreshToken: token,
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid refresh token",
      });
    }

    const accessToken = generateAccestoken(user);

    return res.status(200).json({
      accessToken,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Refresh token failed",
      error: error.message,
    });
  }
};

module.exports = {
  register,
  login,
  refreshToken,
  generateAccestoken,
  generateRefreshToken,
};