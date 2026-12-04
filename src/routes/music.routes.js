const express = require("express");
const musicController=require("../controllers/music.controller")
const authmiddleware=require("../middlewares/auth.middleware")

const multer=require("multer")
const upload=multer({
    storage:multer.memoryStorage()
})
const router = express.Router();

router.post("/upload",authmiddleware.authartist,upload.single("music"),musicController.createMusic)
router.post("/album",authmiddleware.authartist,musicController.createAlbum)
router.get("/",authmiddleware.authUser,musicController.getallmusic)
router.get("/album",authmiddleware.authUser,musicController.getallAlbums)
module.exports=router