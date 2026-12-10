const fs = require("fs");
const cloudinary = require("../helpers/cloudinary");
const Student = require("../models/student");
const { profile } = require("console");

// const addFunction = ()=>2*3
// console.log(addFunction())

exports.createStudent = async (req, res) => {
    try {

        console.log(req.file)
        const uploadedPicture =await cloudinary.uploader.upload(req.file.path).then((result)=>{return result}).catch((err)=>console.log("Unable to upload image to cloudinary due to" + err))

        console.log(uploadedPicture)
        const checkStudent = await Student.findOne({ email:req.body.email });
        if (checkStudent) {
            return res.status(400).json({ message: `Student with the email ${req.body.email} already exists` });
        }
        const checkPhone = await Student.findOne({ phoneNumber:req.body.phoneNumber });
        if (checkPhone) {
            return res.status(400).json({ message: `Student with the phone number ${req.body.phoneNumber} already exists` });
        }
                const data = { 
            firstName:req.body.firstName, 
            lastName:req.body.lastName, 
            email:req.body.email, 
            phoneNumber:req.body.phoneNumber,
            password:req.body.password,
            profilePicture:uploadedPicture.secure_url,
            profilePictureId:uploadedPicture.public_id
        } 
        const student = await Student.create(data);
        res.status(201).json({ message: "Student successfully created", data: student });
        fs.unlink(req.file.path,(err)=>{if(err){console.log(err)}});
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

exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find().populate("courses")
        res.status(200).json({ message:"All students retrieved successfully", data: students })
    } catch (err) {
        res.status(500).json({ message:"An error occured", error: err.message })
    }
}

exports.deleteStudent = async (req, res) => {
    try {
        const id = req.params.studentId
        const student = await Student.findByIdAndDelete(id)
        if (!student) return res.status(404).json({ message: "Student not found" })
            // Delete directly using the saved public_id
        if (student.profilePictureId) {
            const result = await cloudinary.uploader.destroy(student.profilePictureId);
            console.log("Cloudinary delete result:", result); // Should print { result: 'ok' }
        }
        res.status(200).json({ message:"Student deleted successfully"})
    } catch (err) {
         res.status(500).json({ message:"An error occured", err: err.message })
    }
}

exports.updateProfilePicture = async (req, res) => {
    try {
        const student = await Student.findById(req.params.studentId);
        if (!student) return res.status(404).json({ message: "Student not found" });

        await cloudinary.uploader.destroy(student.profilePictureId);
        const uploaded = await cloudinary.uploader.upload(req.file.path);

        const updated = await Student.findByIdAndUpdate(
            req.params.studentId,
            { profilePicture: uploaded.secure_url, profilePictureId: uploaded.public_id },
            { new: true }
        );

        fs.unlink(req.file.path, () => {});
        res.status(200).json({ message: "Profile picture updated", data: updated });
    } catch (err) {
        res.status(500).json({ message: "An error occured", error: err.message });
    }
}; 