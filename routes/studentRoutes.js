
const router = require("express").Router()

const { createStudent, getStudent} = require("../controllers/studentController")
const upload = require("../middlewares/multer")

router.post("/student",upload.single("profilePicture"),createStudent)
router.get("/student/:studentId",getStudent)

module.exports = router