const bcrypt = require('bcrypt');
require('dotenv');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/user.models.js');


const signUp = async (req, res)=>{
    try {

        const {name, email, password}=req.body;
        const user = await UserModel.findOne({email});
        if(user){
            return res
            .status(409)
            .json({
                message: "User already exist, you can login",
                success: false
            })
        }
        const userModel =new UserModel({name, email, password});
        userModel.password = await bcrypt.hash(password, 10);
        const saved = await userModel.save();
        console.log("saved User :", saved);
        

        res.status(201)
        .json({
            message: "signUp successfully",
            success: true
        })

    } catch (error) {
        res.status(500)
        .json({
            message: "Internal server error",
            success: false
        })
    }
}


const login = async (req, res)=>{
    try {

        const {name, email, password}=req.body;
        const user = await UserModel.findOne({email});
        if(!user){
            return res
            .status(409)
            .json({
                message: "ERR LOGIN",
                success: false
            })
        }

        const isPassword = await bcrypt.compare(password, user.password);
        if(!isPassword){
            return res
            .status(400)
            .json({
                message: "Password is incorrect",
                success: false
            })
        }

        const jwtToken = jwt.sign(
            {email: user.email, _id: user._id },
            process.env.JWT_SECRET,
            {expiresIn: '24h'}
        )

        res.status(200)
        .json({
            message: "login successfully",
            success: true,
            jwtToken,
            email,
            name: user.name
        })

    } catch (error) {
        res.status(500)
        .json({
            message: "Internal server error",
            success: false
        })
    }
}



module.exports = {signUp, login} 