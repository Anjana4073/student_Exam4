import mongoose from "mongoose";


const studentSchema = new mongoose.Schema({
    StudentName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
  
    phone: {
        type: String,
        required: true
    },
    course:{
         type: String,
        required: true
    },
     Batch:{
         type: String,
        required: true
    },
     Admissiondate:{
         type: Date,
        required: true
    },
     fees:{
         type: Number,
        required: true
    },

    // role: {
    //     default: "user"
    // }

})
const Student=mongoose.model("Student",userSchema);
 export default Student;