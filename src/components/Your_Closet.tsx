//Attribution: https://www.flaticon.com/free-icon/add_9312231?related_id=9312231
import addIcon from "../assets/addIcon.png";
import React, { useState, useRef } from "react";

export function Your_Closet() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [images, setImages] = useState<string[]>([]);

  const handleIconClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    const newURLs = files.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...newURLs]);

    event.target.value = "";
  };

  return (
    <div className="flex flex-wrap items-center gap-6 p-6">
      <input
        type="file"
        hidden
        multiple
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
      />
      <button
        type="button"
        onClick={handleIconClick}

        aria-label="Upload Image"
        className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-gray-400 transition hover:border-blue-500"
      >
        <img src={addIcon} alt="" width={30} height={30} />
      </button>

      {images.map((url, index) => (
        <img
          key={url}
          src={url}
          alt={`Clothing item ${index + 1}`}
          className="h-48 w-48 rounded-lg object-cover shadow-md"
        />
      ))}
    </div>
  );

}