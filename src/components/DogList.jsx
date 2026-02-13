import DogItem from "./DogItem";

function DogList({ dogs }) {
  return (
    <div className="dog-grid">
      {dogs.map((dog, index) => (
        <DogItem key={index} src={dog} />
      ))}
    </div>
  );
}

export default DogList;
