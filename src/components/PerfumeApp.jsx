import { useState } from "react";
import PerfumeList from "./PerfumeList";

function PerfumeApp() {
    const [perfumes, setPerfumes] = useState([
  { id: 1, name: "Libre", brand: "YSL", type: "Floral", price: 420, likes: 0 },
  { id: 2, name: "Sauvage", brand: "Dior", type: "Woody", price: 390, likes: 0 },
  { id: 3, name: "Coco Mademoiselle", brand: "Chanel", type: "Floral", price: 450, likes: 0 },
  { id: 4, name: "Good Girl", brand: "Carolina Herrera", type: "Sweet", price: 380, likes: 0 },
  { id: 5, name: "Black Opium", brand: "YSL", type: "Vanilla", price: 410, likes: 0 },
  { id: 6, name: "La Vie Est Belle", brand: "Lancôme", type: "Sweet", price: 400, likes: 0 }
]);

const [name, setName] = useState("");
const [brand, setBrand] = useState("");
const [type, setType] = useState("");
const [price, setPrice] = useState("");
const [search, setSearch] = useState("");


const addPerfume = () => {
  const newPerfume = {
    id: Date.now(),
    name: name,
    brand: brand,
    type: type,
    price: Number(price),
    likes: 0
  };

  setPerfumes([...perfumes, newPerfume]);

  setName("");
  setBrand("");
  setType("");
  setPrice("");
};

const deletePerfume = (id) => {
  setPerfumes(perfumes.filter((perfume) => perfume.id !== id));
};

const likePerfume = (id) => {
  setPerfumes(
    perfumes.map((perfume) =>
      perfume.id === id
        ? { ...perfume, likes: perfume.likes + 1 }
        : perfume
    )
  );
};

const filteredPerfumes = perfumes.filter((perfume) =>
  perfume.name.includes(search) ||
  perfume.brand.includes(search)
);

 return (
    <div>
      <h1> Perfume Collection</h1>
      <input
        type="text"
        placeholder="Search perfumes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

     <PerfumeList
  perfumes={filteredPerfumes}
  deletePerfume={deletePerfume}
  likePerfume={likePerfume}
  search={search}
/>
     

<input
  type="text"
  placeholder="Perfume name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

<input
  type="text"
  placeholder="Brand"
  value={brand}
  onChange={(e) => setBrand(e.target.value)}
/>

<input
  type="text"
  placeholder="Type"
  value={type}
  onChange={(e) => setType(e.target.value)}
/>

<input
  type="number"
  placeholder="Price"
  value={price}
  onChange={(e) => setPrice(e.target.value)}
/>

<button onClick={addPerfume}>Add Perfume</button>
    </div>
 );
}
export default PerfumeApp;

