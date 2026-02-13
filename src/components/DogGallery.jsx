import "../styles/gallery.css";
import { useDogs } from "../hooks/useDogs";
import DogList from "./DogList";
import Controls from "./Controls";

function DogGallery() {
  const {
    dogs,
    isInitialLoading,
    isAdding,
    isRefreshing,
    addDog,
    refreshDogs,
    clearDogs,
  } = useDogs();

  return (
    <div className="gallery-wrapper">
      <div className="gallery-container">
        <h2 className="gallery-title">Dog Gallery</h2>

        <p className="gallery-counter">Loaded dogs: {dogs.length}</p>

        {isInitialLoading && <p className="loading">Loading...</p>}

        <Controls
          onAdd={addDog}
          onRefresh={refreshDogs}
          onClear={clearDogs}
          isAdding={isAdding}
          isRefreshing={isRefreshing}
        />

        <div className="gallery-content">
          {isInitialLoading ? (
            <p className="loading">Loading...</p>
          ) : dogs.length === 0 ? (
            <p className="empty-state">No dogs loaded yet</p>
          ) : (
            <DogList dogs={dogs} />
          )}
        </div>
      </div>
    </div>
  );
}

export default DogGallery;
