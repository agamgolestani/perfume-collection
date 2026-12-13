
import PerfumeCard from "./PerfumeCard";

function PerfumeList({ perfumes, deletePerfume, likePerfume, search }) {

  if (perfumes.length === 0) {
    if (search !== "") {
      return <p>No perfumes found</p>;
    }

    return <p>No perfumes in the collection</p>;
  }

  return (
    <div>
      {perfumes.map((perfume) => (
        <PerfumeCard
          key={perfume.id}
          perfume={perfume}
          deletePerfume={deletePerfume}
          likePerfume={likePerfume}
        />
      ))}
    </div>
  );
}

export default PerfumeList;
