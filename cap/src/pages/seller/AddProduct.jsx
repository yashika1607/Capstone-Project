import { assets, categories } from "../../assets/assets";
import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import "./AddProduct.css"; // Make sure the path is correct

const AddProduct = () => {
  const { axios } = useContext(AppContext);
  const [files, setFiles] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");
  // Fertilizer-specific fields
  const [quantity, setQuantity] = useState("");
  const [npkRatio, setNpkRatio] = useState("");
  const [applicationMethod, setApplicationMethod] = useState("");
  const [coverageArea, setCoverageArea] = useState("");
  const [shelfLife, setShelfLife] = useState("");

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();

      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("price", price);
      formData.append("offerPrice", offerPrice);
      // Fertilizer-specific fields
      if (quantity) formData.append("quantity", quantity);
      if (npkRatio) formData.append("npkRatio", npkRatio);
      if (applicationMethod) formData.append("applicationMethod", applicationMethod);
      if (coverageArea) formData.append("coverageArea", coverageArea);
      if (shelfLife) formData.append("shelfLife", shelfLife);

      for (let i = 0; i < files.length; i++) {
        formData.append("image", files[i]);
      }

      const { data } = await axios.post("/api/product/add-product", formData);
      if (data.success) {
        toast.success(data.message);
        setName("");
        setDescription("");
        setCategory("");
        setPrice("");
        setOfferPrice("");
        setQuantity("");
        setNpkRatio("");
        setApplicationMethod("");
        setCoverageArea("");
        setShelfLife("");
        setFiles([]);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="add-product-wrapper">
      <form onSubmit={handleSubmit} className="add-product-form">
        <div>
          <p className="form-label">Product Image</p>
          <div className="upload-area">
            {Array(4)
              .fill("")
              .map((_, index) => (
                <label key={index} htmlFor={`image${index}`}>
                  <input
                    onChange={(e) => {
                      const updatedFiles = [...files];
                      updatedFiles[index] = e.target.files[0];
                      setFiles(updatedFiles);
                    }}
                    accept="image/*"
                    type="file"
                    id={`image${index}`}
                    hidden
                  />
                  <img
                    className="upload-thumb"
                    src={
                      files[index]
                        ? URL.createObjectURL(files[index])
                        : assets.upload_area
                    }
                    alt="uploadArea"
                    width={100}
                    height={100}
                  />
                </label>
              ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="product-name">
            Product Name
          </label>
          <input
            id="product-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Type here"
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="product-description">
            Product Description
          </label>
          <textarea
            id="product-description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="form-input resize-none"
            placeholder="Type here"
          ></textarea>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="form-input"
          >
            <option value="">Select Category</option>
            {categories.map((category, index) => (
              <option value={category.path} key={index}>
                {category.path}
              </option>
            ))}
          </select>
        </div>

        <div className="price-section">
          <div className="price-field">
            <label className="form-label" htmlFor="product-price">
              Product Price
            </label>
            <input
              id="product-price"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0"
              className="form-input"
              required
            />
          </div>
          <div className="price-field">
            <label className="form-label" htmlFor="offer-price">
              Offer Price
            </label>
            <input
              id="offer-price"
              type="number"
              value={offerPrice}
              onChange={(e) => setOfferPrice(e.target.value)}
              placeholder="0"
              className="form-input"
              required
            />
          </div>
        </div>

        {/* Fertilizer-specific fields */}
        <div className="fertilizer-section">
          <h3 className="section-heading">Fertilizer Specifications (Optional)</h3>
          
          <div className="form-group">
            <label className="form-label" htmlFor="quantity">
              Quantity
            </label>
            <input
              id="quantity"
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="e.g., 5kg, 10kg, 25kg"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="npk-ratio">
              NPK Ratio
            </label>
            <input
              id="npk-ratio"
              type="text"
              value={npkRatio}
              onChange={(e) => setNpkRatio(e.target.value)}
              placeholder="e.g., 10-10-10, 19-19-19"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="application-method">
              Application Method
            </label>
            <select
              id="application-method"
              value={applicationMethod}
              onChange={(e) => setApplicationMethod(e.target.value)}
              className="form-input"
            >
              <option value="">Select Method</option>
              <option value="Foliar Spray">Foliar Spray</option>
              <option value="Soil Application">Soil Application</option>
              <option value="Drip Irrigation">Drip Irrigation</option>
              <option value="Broadcasting">Broadcasting</option>
              <option value="Side Dressing">Side Dressing</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="coverage-area">
              Coverage Area
            </label>
            <input
              id="coverage-area"
              type="text"
              value={coverageArea}
              onChange={(e) => setCoverageArea(e.target.value)}
              placeholder="e.g., 1 acre, 500 sq ft"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="shelf-life">
              Shelf Life
            </label>
            <input
              id="shelf-life"
              type="text"
              value={shelfLife}
              onChange={(e) => setShelfLife(e.target.value)}
              placeholder="e.g., 2 years, 18 months"
              className="form-input"
            />
          </div>
        </div>

        <button className="submit-button">ADD</button>
      </form>
    </div>
  );
};

export default AddProduct;
