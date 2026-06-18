import { useContext, useEffect, useState, useRef } from "react";
import { AppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import ProductCard from "../components/ProductCard";

const ProductDetails = () => {
  const { products, addToCart, navigate } = useContext(AppContext);
  const { id } = useParams();

  const [relatedProducts, setRelatedProducts] = useState([]);
  const [thumbnail, setThumbnail] = useState(null);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [zoomStyle, setZoomStyle] = useState({});
  const [showZoom, setShowZoom] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const imageRef = useRef(null);
  const zoomRef = useRef(null);

  useEffect(() => {
    const foundProduct = products.find((p) => p.id === id || p._id === id);
    setProduct(foundProduct);
    setLoading(false);

    if (foundProduct) {
      setThumbnail(foundProduct.image?.[0] || null);

      // Get related products from the same category, excluding current product
      const related = products
        .filter(
          (item) =>
            item.category === foundProduct.category &&
            item.id !== id &&
            item._id !== id // Exclude current product
        )
        .slice(0, 5); // Limit to 5 products

      setRelatedProducts(related);
      console.log("Related products:", related); // Debug log
    }
  }, [products, id]);

  const handleMouseMove = (e) => {
    if (!imageRef.current) return;

    const { left, top, width, height } =
      imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setCursorPos({ x, y });

    setZoomStyle({
      backgroundImage: `url(${thumbnail || product.image[0]})`,
      backgroundPosition: `${x}% ${y}%`,
      backgroundSize: `${width * 2}px ${height * 2}px`,
    });
  };

  const handleMouseEnter = () => {
    setShowZoom(true);
  };

  const handleMouseLeave = () => {
    setShowZoom(false);
  };

  if (loading) {
    return <div className="mt-16 p-4">Loading product...</div>;
  }

  if (!product) {
    return (
      <div className="mt-16 p-4">
        <p>Product not found</p>
        <Link to="/products" className="text-indigo-500 hover:underline">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-16">
      {/* Breadcrumbs */}
      <p className="text-sm mb-4">
        <Link to="/" className="hover:text-indigo-500">
          Home
        </Link>{" "}
        /
        <Link to="/products" className="hover:text-indigo-500">
          {" "}
          Products
        </Link>{" "}
        /
        <Link
          to={`/products/${product.category.toLowerCase()}`}
          className="hover:text-indigo-500"
        >
          {product.category}
        </Link>{" "}
        /<span className="text-indigo-500"> {product.name}</span>
      </p>

      {/* Product Details */}
      <div className="flex flex-col md:flex-row gap-16 mt-4">
        {/* Product Images */}
        <div className="flex gap-3">
          <div className="flex flex-col gap-3">
            {product.image?.map((image, index) => (
              <div
                key={index}
                onClick={() => setThumbnail(image)}
                className={`border max-w-24 border-gray-500/30 rounded overflow-hidden cursor-pointer ${
                  thumbnail === image ? "ring-2 ring-green-500" : ""
                }`}
              >
                <img
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <div
            className="relative border border-gray-500/30 max-w-[500px] max-h-[420px] rounded overflow-hidden"
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            ref={imageRef}
          >
            <img
              src={thumbnail || product.image[0]}
              alt={product.name}
              className="w-full h-full object-contain cursor-zoom-in"
            />

            {/* Zoom Lens */}
            {showZoom && (
              <div
                className="absolute hidden md:block w-32 h-32 rounded-full pointer-events-none border-2 border-white bg-white bg-opacity-30 shadow-lg"
                style={{
                  left: `${cursorPos.x - 16}%`,
                  top: `${cursorPos.y - 16}%`,
                  transform: "translate(-50%, -50%)",
                  ...zoomStyle,
                }}
                ref={zoomRef}
              />
            )}
          </div>
        </div>

        {/* باقي الكود بدون تغيير */}
        <div className="flex-1 mt-4 md:mt-0">
          <h1 className="text-2xl font-bold">{product.name}</h1>

          <div className="flex items-center mt-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <img
                key={star}
                src={star <= 4 ? assets.star_icon : assets.star_dull_icon}
                alt="Rating star"
                className="w-4 h-4"
              />
            ))}
            <span className="ml-2">(4 reviews)</span>
          </div>

          <div className="mt-6">
            <p className="text-gray-500 line-through">${product.price}</p>
            <p className="text-xl font-semibold">${product.offerPrice}</p>
            <p className="text-sm text-gray-500">(Inclusive of all taxes)</p>
          </div>

          <div className="mt-6">
            <h2 className="font-medium">About Product</h2>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              {product.description?.map((desc, i) => (
                <li key={i} className="text-gray-700">
                  {desc}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-4 mt-8">
            <button
              onClick={() => addToCart(product._id || product.id)}
              className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 transition"
            >
              Add to Cart
            </button>
            <button
              onClick={() => {
                addToCart(product._id || product.id);
                navigate("/cart");
                scrollTo(0, 0);
              }}
              className="flex-1 py-3 bg-green-600 text-white hover:bg-green-700 transition"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="mt-16 text-center">
          <div className="flex flex-col items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 uppercase">
              Related Products
            </h2>
            <div className="w-16 h-1 bg-green-600 rounded-full mt-2"></div>
          </div>

          {/* Products grid - centered with max-width */}
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
              {relatedProducts.map((product, index) => (
                <ProductCard
                  key={product.id || product._id || index}
                  product={product}
                />
              ))}
            </div>

            {/* Centered "See more" button */}
            <div className="flex justify-center mt-12">
              <button
                onClick={() => {
                  navigate("/products");
                  window.scrollTo(0, 0);
                }}
                className="px-8 py-3 border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition-colors duration-300 rounded-lg font-medium"
              >
                See More Products
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
