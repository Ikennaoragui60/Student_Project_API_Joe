
const router = require("express").Router()

const { createStudent, getStudent} = require("../controllers/studentController")

router.post("/student",createStudent)
router.get("/student/:studentId",getStudent)

module.exports = router