import { useState } from "react";

const AddProduct = () => {
  const [productData, setProductData] = useState({
    name: "",
    description: "",
    category: "",
    price: 0,
    offerPrice: 0,
    images: Array(4).fill(null),
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setProductData((prev) => ({
      ...prev,
      [id]:
        id === "price" || id === "offerPrice" ? parseFloat(value) || 0 : value,
    }));
  };

  const handleImageChange = (e, index) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({
        ...prev,
        images: "Please upload only image files",
      }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const newImages = [...productData.images];
      newImages[index] = {
        file,
        preview: reader.result,
      };
      setProductData((prev) => ({
        ...prev,
        images: newImages,
      }));
      setErrors((prev) => ({ ...prev, images: "" }));
    };
    reader.readAsDataURL(file);
  };

  const removeImage = (index) => {
    const newImages = [...productData.images];
    newImages[index] = null;
    setProductData((prev) => ({
      ...prev,
      images: newImages,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!productData.name.trim()) newErrors.name = "Product name is required";
    if (!productData.category) newErrors.category = "Please select a category";
    if (productData.price <= 0)
      newErrors.price = "Price must be greater than 0";
    if (productData.images.filter((img) => img !== null).length === 0) {
      newErrors.images = "At least one image is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Product data to submit:", productData);
      setSuccessMessage("Product added successfully!");

      // Reset form after successful submission
      setProductData({
        name: "",
        description: "",
        category: "",
        price: 0,
        offerPrice: 0,
        images: Array(4).fill(null),
      });
    } catch (error) {
      console.error("Error submitting product:", error);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  return (
    <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll flex flex-col justify-between">
      <form onSubmit={handleSubmit} className="md:p-10 p-4 space-y-5 max-w-lg">
      <h2 className="text-lg font-medium">Add New Product</h2>

        {successMessage && (
          <div className="p-3 bg-green-100 text-green-700 rounded">
            {successMessage}
          </div>
        )}

        <div>
          <p className="text-base font-medium">Product Image</p>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            {Array(4)
              .fill("")
              .map((_, index) => (
                <div key={index} className="relative">
                  <label htmlFor={`image${index}`}>
                    <input
                      accept="image/*"
                      type="file"
                      id={`image${index}`}
                      onChange={(e) => handleImageChange(e, index)}
                      hidden
                    />
                    {productData.images[index] ? (
                      <div className="w-24 h-24 rounded border border-gray-300 overflow-hidden">
                        <img
                          src={productData.images[index].preview}
                          alt={`Preview ${index}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <img
                        className="w-24 h-24 cursor-pointer object-cover border border-gray-300 rounded"
                        src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/e-commerce/uploadArea.png"
                        alt="uploadArea"
                      />
                    )}
                  </label>
                  {productData.images[index] && (
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
          </div>
          {errors.images && (
            <p className="text-red-500 text-sm mt-1">{errors.images}</p>
          )}
        </div>

        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium" htmlFor="name">
            Product Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Type here"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
            value={productData.name}
            onChange={handleInputChange}
            required
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium" htmlFor="description">
            Product Description
          </label>
          <textarea
            id="description"
            rows={4}
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none"
            placeholder="Type here"
            value={productData.description}
            onChange={handleInputChange}
          ></textarea>
        </div>

        <div className="w-full flex flex-col gap-1">
          <label className="text-base font-medium" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
            value={productData.category}
            onChange={handleInputChange}
            required
          >
            <option value="">Select Category</option>
            {[
              { name: "Electronics" },
              { name: "Clothing" },
              { name: "Accessories" },
            ].map((item, index) => (
              <option key={index} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="text-red-500 text-sm mt-1">{errors.category}</p>
          )}
        </div>

        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium" htmlFor="price">
              Product Price
            </label>
            <input
              id="price"
              type="number"
              placeholder="0"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
              value={productData.price || ""}
              onChange={handleInputChange}
              min="0"
              step="0.01"
              required
            />
            {errors.price && (
              <p className="text-red-500 text-sm mt-1">{errors.price}</p>
            )}
          </div>
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium" htmlFor="offerPrice">
              Offer Price
            </label>
            <input
              id="offerPrice"
              type="number"
              placeholder="0"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
              value={productData.offerPrice || ""}
              onChange={handleInputChange}
              min="0"
              step="0.01"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-8 py-2.5 bg-green-500 text-white font-medium rounded hover:bg-green-600 transition-colors disabled:bg-gray-400"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Adding..." : "ADD PRODUCT"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
