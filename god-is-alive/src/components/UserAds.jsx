
import React from 'react';

const UserAds = () => {
  return (
    <div className="bg-white shadow rounded p-4">
      <h2 className="text-lg font-bold mb-4">Mes annonces & services</h2>
      <ul className="space-y-2 text-sm">
        <li className="p-2 border rounded hover:bg-gray-100 cursor-pointer">👕 Vente de T-shirt personnalisé</li>
        <li className="p-2 border rounded hover:bg-gray-100 cursor-pointer">💻 Service de création de site web</li>
        <li className="p-2 border rounded hover:bg-gray-100 cursor-pointer">📦 Livraison express 24h</li>
      </ul>
    </div>
  );
};

export default UserAds;
