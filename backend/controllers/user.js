const User=require("../models/user")

const handleGetAllUsers=async(req,res)=>{
    //It is a good practice to use X at the starting of custum headers
    res.setHeader("X-my-name", "Mohd Fahad")
    res.json(await User.find())
}

const handlegetUserById=async(req,res)=>{
     try {
            const id = req.params.id;
            const user = await User.findById(id)
            if (!user) {
                return res.status(404).json({ msg: "No Data Found" });
            }
            
            res.json(user)
        }
        catch (err) {
            res.status(404).json({ msg: "No Data Found" })
        }
}

const handleUpdateUserById=async(req,res)=>{
    try {
            const id = req.params.id
            await (User.findByIdAndUpdate(id, { lastName: "Changed" }))
            res.status(200).json({ status: "success" })
        } catch (err) {
            res.status(404).json({ msg: "No Data Found" })
        }
}

const handleDeleteUserById=async(req,res)=>{
   try {
            const id = req.params.id
            await (User.findByIdAndDelete(id))
            res.status(200).json({ status: "success" })
        } catch (err) {
            res.status(404).json({ msg: "No Data Found" })
        }
}

const handleCreateNewUser=async(req,res)=>{
   const body = req.body
    if (!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title) {
        res.status(400).json({ 'meaage': 'All Fields ae requires' })
    }
    const result = await User.create({
        firstName: body.first_name,
        lastName: body.last_name,
        email: body.email,
        gender: body.gender,
        jobTitle: body.job_title
    })
    console.log(result)
    return res.status(201).json({ msg: "success" ,id:result._id})
}


module.exports={
    handleGetAllUsers,
    handlegetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handleCreateNewUser,
}