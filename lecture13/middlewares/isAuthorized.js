const isAuthorized = (req,res,next)=>{
    let token = req.headers.cookie

    if((!token) && (token!= "12345")){
        return res.status(401).send("Unauthorized")    
    }
    next()
}

const isloggedIn = (req,res,next)=>{
    let login = true;

    if(!login){
        return res.status(401).send("bhai tu fir aagya")
    }
    next()
}

module.exports = {isAuthorized,isloggedIn}