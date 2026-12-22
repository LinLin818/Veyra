//Attribution: https://www.flaticon.com/free-icon/add_9312231?related_id=9312231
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

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    const newItems = files.map((file) => ({
      id: crypto.randomUUID(),
      url: URL.createObjectURL(file),
      file,
    }));
    setItems((prev) => [...prev, ...newItems]);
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

      {items.map((item) => (
        <img
          key={item.id}
          src={item.url}
          alt="Clothing item"
          className="h-48 w-48 rounded-lg object-cover shadow-md"
        />
      ))}
    </div>
  );
}