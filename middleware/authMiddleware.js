// A function that runs before the actual route. 
// To check wether the user authenticated or not 

const JWT = require('jsonwebtoken')

module.exports = async (req,res,next)=>{
    try{
        // get token 
        const token = req.headers["authorization"]?.split(" ")[1]
        if (!token) {
        return res.status(401).send({
            success:false,
            message:'No token provided'
        });
}
        JWT.verify(token,process.env.JWT_SECRET,(err,decode)=>{
            console.log("TOKEN:", token);
            console.log("ERROR:", err);
            console.log("DECODE:", decode);
            if (err){
            res.status(401).send({
                success:false,
                message: 'Un-authorize user'
            })
        }else{
            // req.body.id = decode.id;
            req.user = decode;
            next();
            }
            
        }
        )
    }catch(error){
        res.status(500).send({
            success: false,
            message:'Error in auth API',
            error
        })
    }
}

