import bcrypt from "bcrypt";
import db from "../models/index.js";

const User = db.User;

export async function registor(req, res) {
    try{
        const {name, email, phone, password} = req.body;
        if(!name || !email || !phone || !password ){
            return res.status(400).json({message:"All fields are required"});
        }
        const existing= await User.findOne({where:{email}})
        if(existing){
            return res.status(400).json({message:"User already exists"})
        }

        const password_hash= await bcrypt.hash(password, 10);

        const user= await User.create({
            name,email,phone,password_hash,role:'owner', school_id:null
        })
        return res.status(200).json({user:{name:user.name, email:user.email, role:user.role},
        message:"User Created Successfully!"})
    }
    catch (error) {
        return res.status(500).json({message:"Internal Server Error", error:error.message})
    }
}
