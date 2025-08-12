


export const authorization=(acces_Role=[])=>{
    return (req,res,next)=>{
        if(!acces_Role.includes(req.user?.role)){
            throw new Error("Unauthorized",{cause:401})
        }
        next()
    }
}
