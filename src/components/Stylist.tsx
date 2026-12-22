// Display AI generated outfit ideas
import type { ClothingItem } from "../App";
type StylistProps = {
    items: ClothingItem[];
}


export function Stylist({items}: StylistProps){
    return(
        <>
        <div>
            <h1> AI Stylist </h1>
            
        </div>
        <p className = "text-gray-500 mt-2">
            Your wardrobe contains {items.length} items
        </p>
        <div className = "grid grid-cols-3 gap-4 mt-6">

            {items.map((item) => (
                <div key={item.id}>
                    <img 
                    src={item.url}
                    alt="Clothing Item "
                    className="w-full h-48 object-cover rounded-lg" />

                </div>
            ))}
        </div>
        </>
    )
}


