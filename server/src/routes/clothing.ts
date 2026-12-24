import express, {Request, Response } from "express";
import multer from "multer";
import { recognizeClothing } from "../services/recognition";
import { saveClothingItem } from "../services/clothingService";
const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024

    }
})

router.post(
    "/recognize",
    upload.single("image"),
    async(req: Request, res: Response) => {
        try{
            if(!req.file){
                return res.status(400).json({
                    error:"Please upload an image"
                })
            }
            const imageBase64 = req.file.buffer.toString("base64");
            const result = await recognizeClothing(
            imageBase64,
            req.file.mimetype
);

const savedItem = await saveClothingItem(result);
            return res.status(200).json({
            success: true,
            message: "Clothing item recognized and saved!",
            item: savedItem
});

        } catch (error) {
            console.error(error);

            return res.status(500).json({
                error: "Clothing recognition failed."
            });
        }
    }
)