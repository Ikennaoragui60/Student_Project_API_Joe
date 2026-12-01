
const router = require("express").Router()
const { createCourse, getCourse } = require("../controllers/courseController")

router.post("/course/:studentId", createCourse)
router.get("/course/:courseId", getCourse)

module.exports = router