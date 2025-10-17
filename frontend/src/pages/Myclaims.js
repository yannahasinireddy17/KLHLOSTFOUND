import React from 'react';

function MyClaims() {
  const myClaims = [
    { id: 1, title: "Black Wallet", status: "Claimed" },
    { id: 2, title: "Keys", status: "Pending" }
  ];

  return (
    <div className="cards-grid">
      {myClaims.map(item => (
        <div className="card" key={item.id}>
          <h3>{item.title}</h3>
          <p style={{color: item.status === 'Claimed' ? 'green' : 'orange', marginTop:'5px'}}>{item.status}</p>
        </div>
      ))}
    </div>
  );
}

export default MyClaims;
