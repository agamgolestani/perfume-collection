
function PerfumeCard({ perfume, deletePerfume, likePerfume }) {



  return (
    <div>
      <h2>{perfume.name}</h2>
      <p>Brand: {perfume.brand}</p>
      <p>Type: {perfume.type}</p>
      <p>Price: {perfume.price} ₪</p>

      <button onClick={() => deletePerfume(perfume.id)}>
        Delete
      </button>

      <button onClick={() => likePerfume(perfume.id)}>
        ❤️ Like ({perfume.likes})
      </button>

    </div>
  );
}

export default PerfumeCard;
