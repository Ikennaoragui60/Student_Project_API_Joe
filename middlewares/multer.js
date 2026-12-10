const multer = require("multer");

const destination =(req, file, cb)=>{
    cb(null, "./upload")};

const filename =(req, file, cb)=>{
    cb(null, file.originalname)};

const fileFilter = (req,file,cb)=>{

    const fileType = ["image/svg", "image/jpeg", "image/jpg", "image/png"]

    if (!fileType.includes(file.mimetype)){
        // cb(null, "invalid picture format")
        const error  =new Error('Invalid picture format')

        error.code = "BIG FILE"
          cb(error, false);
    }else{
        cb(null, true)
    }
}
const limits = {fileSize: 1024*1024 };

const storage = multer.diskStorage({destination, filename});

const upload = multer({storage,fileFilter,limits});

module.exports = upload