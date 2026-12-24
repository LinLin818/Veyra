// Attribution: https://www.flaticon.com/free-icon/add_9312231?related_id=9312231

import addIcon from "../assets/addIcon.png";
import React, { useRef } from "react";
import type { ClothingItem } from "../App";

type Props = {
  items: ClothingItem[];
  setItems: React.Dispatch<React.SetStateAction<ClothingItem[]>>;
};

export function Your_Closet({ items, setItems }: Props) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleIconClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files ?? []);

    const newItems: ClothingItem[] = files
      .filter((file) => file.type.startsWith("image/"))
      .map((file) => ({
        id: crypto.randomUUID(),
        url: URL.createObjectURL(file),
        file,
        name: "",
        category: "",
        color: [],
        style: [],
        pattern: "",
      }));

    setItems((prev) => [...prev, ...newItems]);

    event.target.value = "";
  };

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-2">
        My Closet
      </h1>

      <p className="text-gray-500 mb-6">
        Your personal digital wardrobe.
      </p>

      <div className="flex flex-wrap items-center gap-6">

        {/* Upload button */}
        <input
          type="file"
          hidden
          multiple
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/jpeg,image/png"
        />

        <button
          type="button"
          onClick={handleIconClick}
          aria-label="Upload clothing"
          className="flex h-48 w-48 shrink-0 items-center
          justify-center rounded-lg border-2 border-dashed
          border-gray-400 transition hover:border-blue-500"
        >
          <div className="flex flex-col items-center gap-2">
            <img
              src={addIcon}
              alt=""
              width={35}
              height={35}
            />
            <span className="text-sm text-gray-500">
              Add clothing
            </span>
          </div>
        </button>

        {/* Uploaded clothing */}
        {items.map((item) => (
          <div
            key={item.id}
            className="w-48 overflow-hidden rounded-lg shadow-md"
          >
            <img
              src={item.url}
              alt={item.name || "Uploaded clothing"}
              className="h-48 w-48 object-cover"
            />

            <div className="p-3">
              <p className="font-medium text-sm">
                {item.name || "New clothing item"}
              </p>

              <p className="text-xs text-gray-500 mt-1">
                {item.category || "Awaiting AI analysis"}
              </p>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}