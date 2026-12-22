import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { NavBar } from "./components/NavBar";
import { Your_Closet } from "./components/Your_Closet";
import { Saved } from "./components/Saved";

import "./App.css";
import { Stylist } from "./components/Stylist";

export type ClothingItem = {
  id: string;
  url: string;
  file: File;
};

function App() {
  const [items, setItems] = useState<ClothingItem[]>([]);

  return (
    <>
      <NavBar />

      <Routes>
        <Route path="/" element={<Navigate to="/closet" replace />} />

        <Route
          path="/closet"
          element={
            <Your_Closet
              items={items}
              setItems={setItems}
            />
          }
        />

        <Route
          path="/stylist"
          element={<Stylist items = {items}/> }
        />

        <Route
          path="/saved"
          element={<Saved />}
        />
      </Routes>
    </>
  );
}

export default App;