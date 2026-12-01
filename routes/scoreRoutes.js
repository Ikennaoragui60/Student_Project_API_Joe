
const router = require("express").Router()
const {createScore, getScore} = require("../controllers/scoreController")

router.post("/score/:courseId",createScore)
router.get("/score/:scoreId", getScore)

module.exports = router