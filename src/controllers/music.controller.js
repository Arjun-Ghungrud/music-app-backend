const musicModel=require("../models/music.model")
const {uploadfile}=require("../services/storage.service")
const albumModel=require("../models/album.model")

const jwt=require("jsonwebtoken")

async function createMusic(req,res) {
   
    const{title}=req.body;
    const file=req.file

    const result = await uploadfile(file.buffer.toString("base64"));
    const music=await musicModel.create({
        uri:result.url,
        title,
        artist:req.user.id
    })
    res.status(201).json({
        message:"Music Created Sucessfully",
        music:{
            id:music._id,
            uri:music.uri,
            title:music.title,
            artist:music.artist
        }
    })
}


async function createAlbum(req,res) {
    const{ title , musicIds}=req.body;
    const album=await albumModel.create({
        title,
        artist:req.user.id,
        music:musicIds
    })
    res.status(201).json({
        message:"Album Created Sucessfully",
        album:{
            id:album._id,
            title:album.title,
            artist:album.artist,
            music:album.music
        }
    })
}

async function getallmusic(req,res) {
    const music=await musicModel.find()
    res.status(200).json({
        message:"Music Fetch sucessfully",
        music:music
    })
}

async function getallAlbums(req,res) {
    const album=await albumModel.find()
        .populate("artist","username email")
        .populate("music")

    res.status(200).json({
        message:"Album fetched successfully",
        album:album
    })
}
module.exports={createMusic,createAlbum,getallmusic,getallAlbums}