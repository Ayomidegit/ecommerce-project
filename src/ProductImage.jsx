import imageProduct1 from "./assets/image-product-1.jpg";
import thumb1 from "./assets/image-product-1-thumbnail.jpg";
import thumb2 from "./assets/image-product-2-thumbnail.jpg";
import thumb3 from "./assets/image-product-3-thumbnail.jpg";
import thumb4 from "./assets/image-product-4-thumbnail.jpg";

function ProductImage() {
  return (
    <div className="product-image-section">
      <img src={imageProduct1} alt="Sneakers" className="main-product-image" />
      <div className="thumbnail-gallery">
        <img
          src={thumb1}
          alt="Sneakers thumbnail 1"
          className="thumbnail-image active"
        />
        <img
          src={thumb2}
          alt="Sneakers thumbnail 2"
          className="thumbnail-image"
        />
        <img
          src={thumb3}
          alt="Sneakers thumbnail 3"
          className="thumbnail-image"
        />
        <img
          src={thumb4}
          alt="Sneakers thumbnail 4"
          className="thumbnail-image"
        />
      </div>
    </div>
  );
}

export default ProductImage;
