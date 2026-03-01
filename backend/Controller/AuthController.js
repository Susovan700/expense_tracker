import User from '../Models/UserModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const JWT_SECRET = "1234";

export const register = async (req, res) => {
    try{
        const {username, email, password} = req.body;

        let user = await User.findOne({email});

        if(user){
            return res.status(400).json({message: "User already exists"});
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = new User({
            username,
            email,
            password: hashedPassword
        });
        await user.save();

        res.status(201).json({message: "User registered successfully"});
    }
    catch(error){
        res.status(500).json({message: "Server error during registration"});
    }
};

export const login = async (req,res) => {
    try{
        const{email, password} = req.body;

        const user = await User.findOne({email});

        if(!user){
            return res.status(400).json({message: "Invalid credentials"});
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.status(400).json({message: "Invalid credentials"});
        }

        const token = jwt.sign({user: user._id}, JWT_SECRET, { expiresIn: "1h" });
        res.json({token, user: {id: user._id, username: user.username, email: user.email}});
    }
    catch(error){
        res.status(500).json({message: "Server error during login"});
    }
}