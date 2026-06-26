import { useParams } from "react-router-dom";
import { galleryData } from "../data";

function Gallery() {
  const { id } = useParams();

  const image = galleryData.find((item) => item.id === id);

  if (!image) {
    return <h2>Image Not Found</h2>;
  }

  return (
    <div>
      <img src={image.imageUrl} alt={image.title} width="300" />

      <h1>{image.title}</h1>

      <h3>Category</h3>
      <p>{image.category}</p>

      <h3>Description</h3>
      <p>{image.description}</p>
    </div>
  );
}

export default Gallery;