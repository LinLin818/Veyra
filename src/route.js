const express = require('express')
const multer = require('multer')
const cors = require('cors')


const app = express()
app.use(cors())


const upload = multer({dest:'uploads/'});
app.post('/upload', upload.single('file'), (req, res)=> {
    if (!req.file){
        return res.status(400).send("No file uploaded");
    }
    console.log('Saved file', req.file)
    res.status(200).json({message: 'file uploaded successfully'})
})

app.listen(3000, () => console.log("Server running on port 5143"))