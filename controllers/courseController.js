
const Course = require("../models/course")
const student = require("../models/student");

exports.createCourse  = async (req, res) => {
    try {
        const id = req.params.studentId
        const findStudent = await student.findById(id)
        if(!findStudent){
            return res.status(404).json({message:"Student not found"})
        }
        // const findCourseExists = await Course.findOne({code:req.body.code, students:id})
        // if(findCourseExists){
        //     return res.status(400).json({message:`Course with the code ${req.body.code} already exists for this student`})
        // }
        const data = { 
            title:req.body.title,
            code:req.body.code,
            description:req.body.description,
            students:id
        } 
        const course = await Course.create(data)
        findStudent.courses.push(course._id)
        await findStudent.save()
                res.status(201).json({ message: "Course created", data: course })
    } catch (err) {
        res.status(500).json({ message: "An error occured", error:err.message })
    }
}

exports.getCourse = async (req, res) => {
    try {
        const id = req.params.courseId
        const course = await Course.findById(id).populate("students")
        // const course = await Course.findById(id).populate({path: "students",populate: {path: "courses"}})
        if (!course) return res.status(404).json({ message: "Course not found" })
        res.status(200).json({message:"Course succesfully retrieved", data: course })
    } catch (err) {
        res.status(500).json({message:"An error occured", error: err.message })
    }
}