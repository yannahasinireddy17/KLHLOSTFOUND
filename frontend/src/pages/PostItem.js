import React, { useState } from 'react';

function PostItem() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Item Posted: ${title}`);
    setTitle('');
    setDescription('');
    setImage(null);
  }

  return (
    <div className="form-container">
      <h2>Post a Lost Item</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Item Name" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} required />
        <button type="submit">Post Item</button>
      </form>
    </div>
  );
}

export default PostItem;
