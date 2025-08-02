import { useState } from "react";
import "../styles/UploadForm.css";

const UploadForm = () => {
  const [image, setImage] = useState(null);
  const [selectedOption, setSelectedOption] = useState("");

  const handleUpload = (e) => {
    e.preventDefault();
    if (image && selectedOption) {
      alert("Image submitted. We will evaluate the discount and notify you.");
    }
  };

  return (
    <div className="upload-form">
      <h2>Transform Your Memories</h2>
      <form onSubmit={handleUpload}>
        <label>Upload Item Image:</label>
        <input type="file" onChange={(e) => setImage(e.target.files[0])} required />
        
        <label>Select Desired Transformation:</label>
        <select onChange={(e) => setSelectedOption(e.target.value)} required>
          <option value="">Choose an option</option>
          <option value="Cushion">Cushion</option>
          <option value="Home Decor">Home Decor</option>
          <option value="Scrapbook">Scrapbook</option>
          <option value="Mini Album">Mini Album</option>
          <option value="Toys">Toys</option>
        </select>

        <label>Upload Recyclable Waste (Optional for Discount):</label>
        <input type="file" />

        <button type="submit">Submit</button>
      </form>
      <p className="pickup-info">
        We'll arrange collection or you can post the items. For assistance, contact: <strong>+91 9876543210</strong>
      </p>
    </div>
  );
};

export default UploadForm;
