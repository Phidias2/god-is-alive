
import React from 'react';

const CartPanel = () => {
  return (
    <div className="bg-white shadow rounded p-4 mt-4">
      <h2 className="text-lg font-bold mb-4">Mon Panier</h2>
      <p className="text-sm text-gray-500">Vous avez 2 articles dans votre panier.</p>
      <button className="mt-2 bg-green-600 text-white px-4 py-2 rounded">Voir le panier</button>
    </div>
  );
};

export default CartPanel;
