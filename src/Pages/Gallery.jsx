import { useParams } from "react-router-dom";
import { galleryData } from "../data";

function Gallery() {
  const { id } = useParams();

  const images = galleryData.find((item) => item.id === Number(id));

  return (
    <div className="details">
      <img src={galleryData.imageUrl} alt={galleryData.category} />
      <h1>{galleryData.title}</h1>

      <h3>About Images:</h3>
      <p>
        {images.map((item, index) => (
          <li key={index}>{item.category}</li>

        ))}
      </p>

    </div>
  );
}

export default Gallery;