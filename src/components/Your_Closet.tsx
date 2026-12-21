//Attribution: https://www.flaticon.com/free-icon/add_9312231?related_id=9312231
import addIcon from "../assets/addIcon.png";
import React, { useState, useRef } from "react";

export function Your_Closet(){
        const fileInputRef = useRef<HTMLInputElement | null>(null);
        const [previewURL, setPreviewURL] = useState<string | null>(null);

        const handleIconClick = () =>{
            fileInputRef.current?.click();

        }

        const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
            const file = event.target.files?.[0];
            if(file){
                const objectURL = URL.createObjectURL(file);
                setPreviewURL(objectURL);

            }
        }

return(
    <>
    <div className = "flex flex-col items-center gap-4">
        <input type ="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className ="hidden"/>
    <button type = "button" onClick={handleIconClick} aria-label="Upload Image" className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-gray-400 text-gray-500 transition hover:border-blue-500 hover:text-blue-500">
    <img src={addIcon} alt = "Add Item" width = {24} height = {24} ></img>
    </button>



 </div>

    </>
)
}