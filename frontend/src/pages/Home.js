import React, { useState } from 'react';

function Home() {
  const [lostItems] = useState([
    { id: 1, title: "Black Wallet", description: "Lost near library", image: "https://via.placeholder.com/300", userEmail: "abc@klh.edu.in" },
    { id: 2, title: "Keys", description: "Set of 3 keys", image: "https://via.placeholder.com/300", userEmail: "xyz@klh.edu.in" }
  ]);

  const claimItem = (id) => {
    alert(`You claimed item ID: ${id}`);
  }

  return (
    <div className="cards-grid">
      {lostItems.map(item => (
        <div className="card" key={item.id}>
          <img
            src={item.image}
            alt={item.title}
            style={{width:'100%', borderRadius:'12px', marginBottom:'12px', height:'180px', objectFit:'cover'}}
          />
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <p style={{fontSize:'12px', color:'#666'}}>Posted by: {item.userEmail}</p>
          <button onClick={() => claimItem(item.id)} style={{marginTop:'10px', width:'100%'}}>Claim</button>
        </div>
      ))}
    </div>
  );
}

export default Home;
