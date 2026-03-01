import jwt from 'jsonwebtoken';
const JWT_SECRET = "1234";

const authMiddleware = async (req, res, next) => {

    const token = req.header("Authorization")?.split(" ")[1];

    if(!token){
        return res.status(401).json({ message: "No token, authorization denied" });
    }

    try{
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded.user;
        next();

    }
    catch(error){
        console.error("Token verification failed", error);
        res.status(401).json({ message: "Token is not valid" });
    }
};

export default authMiddleware;