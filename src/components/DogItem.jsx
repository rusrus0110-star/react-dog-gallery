function DogItem({ src }) {
  return (
    <div className="dog-card">
      <img src={src} alt="dog" className="dog-image" />
    </div>
  );
}

export default DogItem;
