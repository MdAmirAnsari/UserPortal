// controllers/auth.controller.js
const User = require("../Models/user.model.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const home = async (req, res) => {
  try {
    res.status(200).send("hello amir how are you");
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
};
/* ______________________

USER REGISTRATION LOGIC

_________________________*/


const register = async (req,res) => {
    try {
        
      const { userName, email, phone, password } = req.body;

      const userExists = await User.findOne({ email });

      if(userExists){
        return res.status(400).send({msg:"User already exists"});
      }

    const newUser =  await User.create({
        userName,
        email,
        phone,
        password,
      });
        
        const data = req.body;
        res.status(201).json({msg:newUser,token:await newUser.generateAuthToken(),id:newUser._id.toString()});
    } catch (error) {
        res.status(400).send({msg:"gandmare error kyu de rha hai"})
        console.log(error);
    }
}

/* ______________________

USER LOGIN LOGIC

_________________________*/

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).send({ msg: "Invalid email or password" });
        }

        const isMatch = await user.comparePassword(password);

        if (isMatch) {
            res.status(200).json({
             msg: "Login successful",
            token: await user.generateAuthToken(),
             id: user._id.toString() 
          });
        } else {
          res.status(400).json({ msg: "Invalid email or password" });
        }
    } catch (error) {
        console.error(error); 
    }
  }

module.exports = { home , register, login };
