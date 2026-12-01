
const Student = require("../models/student")

exports.createStudent = async (req, res) => {
    try {
        const data = { 
            firstName:req.body.firstName, 
            lastName:req.body.lastName, 
            email:req.body.email, 
            phoneNumber:req.body.phoneNumber,
            password:req.body.password 
        } 
        const checkStudent = await Student.findOne({ email:req.body.email });
        if (checkStudent) {
            return res.status(400).json({ message: `Student with the email ${req.body.email} already exists` });
        }
        const checkPhone = await Student.findOne({ phoneNumber:req.body.phoneNumber });
        if (checkPhone) {
            return res.status(400).json({ message: `Student with the phone number ${req.body.phoneNumber} already exists` });
        }
        const student = await Student.create(data);
        res.status(201).json({ message: "Student successfully created", data: student });
    } catch (err) {
        res.status(500).json({ message:"An error occured", error:err.message });
    }
};

exports.getStudent = async (req, res) => {
    try {
        const id = req.params.studentId
        const student = await Student.findById(id).populate("courses")
        if (!student) return res.status(404).json({ message: "Student not found" })
        res.status(200).json({ message:"Student succesfully retrieved", data: student })
    } catch (err) {
        res.status(500).json({ message:"An error occured", error: err.message })
    }
}