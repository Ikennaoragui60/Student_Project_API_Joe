
const Score = require("../models/score")
const Course = require("../models/course")

exports.createScore = async (req, res) => {
    try {
        const courseId = req.params.courseId
        const findCourse = await Course.findById(courseId)
        if(!findCourse){return res.status(404).json({messag:"Course not found"})}
        const data = {
            student:findCourse.students,
            course:courseId,
            caScore:req.body.caScore,
            examScore:req.body.examScore 
        }
        const newScore = await Score.create(data)
        res.status(201).json({ message: "Score recorded succesfully", data: newScore })
    } catch (err) {
        res.status(500).json({message:"An error occured", error: err.message })
    }
}

exports.getScore = async(req,res)=>{
    try {
        const scoreId = req.params.scoreId
        const data = await Score.findById(scoreId).populate("student").populate("course")
        if(!data){return res.status(404).json({message:"Score not recorded"})}
        res.status(200).json({message:"Score record retrieved succesfully", data:data})
    } catch (err) {
         res.status(500).json({message:"An error occured", error: err.message })
    }
}