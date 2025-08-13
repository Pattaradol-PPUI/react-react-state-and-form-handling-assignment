import { useState } from "react";

function ProductForm() {
 const [name, isName] = useState("")
 const [img, isImg]=useState("")
 const [price,isPrice]=useState("")
 const [des ,isDes] = useState("")
 const [email ,isEmail] = useState("")
const [errors, setErrors] = useState({});

function handleSubmit(e) {
  e.preventDefault();
  
  const newErrors = {};

  if (!name.trim()) { 
    newErrors.name = "Name is required";
  }
  if (!img.trim()) {
    newErrors.img = "Image URL is required";
  }
  if (!price) {
    newErrors.price = "Price is required";
  }
  if (!des.trim()) {
    newErrors.des = "Description is required";
  }
  if (!email.trim()) {
    newErrors.email = "Email is required";
  }

  setErrors(newErrors);


  if (Object.keys(newErrors).length === 0) {
    const productData = {
      name: name,
      price: Number(price),
      image: img,
      description: des,
      email: email
    };

    alert(JSON.stringify(productData, null, 4));
  }
  
}












  return (
    <form className="post-form">
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={name}
            onChange={(event)=> isName(event.target.value)}
            required
          />
        </label>
      </div>
    {errors.name && <div className="request">{errors.name}</div>}
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={img}
            onChange={(event)=> isImg(event.target.value)}
            required
          />
        </label>
      </div>
    {errors.img && <div className="request">{errors.img}</div>}
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={price}
            onChange={(event)=> isPrice(event.target.value)}
            required
          />
        </label>
      </div>
    {errors.price && <div className="request">{errors.price}</div>}
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            value={des}
            onChange={(event)=> isDes(event.target.value)}
            required
            rows={4}
            cols={30}
          />
        </label>
      </div>
    {errors.des && <div className="request">{errors.des}</div>}
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            value={email}
            onChange={(event)=> isEmail(event.target.value)}
            required
          />
        </label>
      </div>
    {errors.email && <div className="request">{errors.email}</div>}
      <div className="form-actions">
        <button type="submit"  onClick={handleSubmit}>Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
