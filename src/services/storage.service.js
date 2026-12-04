const {ImageKit}=require("@imagekit/nodejs")

const imagkitclient=new ImageKit({
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY,
})

async function uploadfile(file) {
    const result=await imagkitclient.files.upload({
        file,
        fileName:"music_"+Date.now(),
        folder:"spotifybackend/music"
    })
    return result;
}

module.exports={uploadfile}