import User from "../model/usermodel.js"
export const createuser = async(req,res)=>{
    try{ const newuser = new User(req.body)
        const {email} = newuser
        const userexists = await User.findOne({email})
        if(userexists) {res.status(400).json({message : "user existe deja"})}
        const savedata =  await newuser.save()
        res.status(200).json({messgae : savedata})

    }catch(error){res.status(500).json(error)}
}
export const getalluser = async(req,res)=>{

    try{  const alluser = await User.find()
        if(!alluser || alluser.length === 0 ) { res.statsu(400).json({message : "no user founded"})
        }
  res.status(200).json(alluser)
    }catch(error){res.status(500).json(error)}
}
export const getuserbyid = async(req,res)=>{
    try{ const id = req.params.id
        const userbyid = await User.findById(id)
        if(!userbyid) {res.status(400).json({message :"no user founded"})}
        res.status(200).json(userbyid)

    }catch(error){res.status(500).json(error)}
}
export const updateduser = async(req,res)=>{
try{
    const id = req.params.id
    const userbyid = await User.findByIdAndUpdate(id,req.body,{new:true})
       if(!userbyid) {res.status(400).json({message :"no user founded"})}
        res.status(200).json(userbyid)
}catch(error){res.status(500).json(error)}
}
export const deleteuser = async(req,res)=>{
    try{
    const id = req.params.id
    const userbyid = await User.findByIdAndDelete(id)
       if(!userbyid) {res.status(400).json({message :"no user founded"})}
        res.status(200).json(userbyid)
}catch(error){res.status(500).json(error)}
}
