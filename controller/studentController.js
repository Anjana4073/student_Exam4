import Student from "../model/studentModel.js";



export const addStudent=async(req,res)=>{
    try{
      const{studentName, email,phone,course,Batch,AdmissionDate,fees}=req.body;
if(!studentName|| !email||!phone||!course||!Batch||!AdmissionDate||!fees){
    return res.status(400).json({
        message:"All fields are required"
    })
}
const student=new Student({
    studentName, email,phone,course,Batch,AdmissionDate,fees
});
await Student.save();
res.status(200).json({
    message:"Student add succesfully",
    student:student
})
    }catch(error){
        res.status(500).json({
            message:"failed to add"
        })
    }
}
export const updatestudent= async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body
        )
        if (!student) {
            return res.status(400).json({
                message: "student not found"
            });
        }
        res.status(200).json({
            message:"student updated successfully",
            student:student
        })

    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
};

//delete a 

export const deletestudent= async(req,res)=>{
    try{
     const student=await student.findByIdAndDelete(req.params.id);
     if(!student){
        return res.status(400).json({
            message:"student with this id is not found"
        })
     }
     res.status(200).json({
        message:"student deleted successfully",
       student:student
     })
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}