
import React from 'react';

const UserStats = () => {
  return (
    <div className="bg-white shadow rounded p-4">
      <h2 className="text-lg font-bold mb-4">Statistiques</h2>
      <ul className="grid grid-cols-2 gap-4">
        <li className="text-sm">Annonces publiées: <strong>5</strong></li>
        <li className="text-sm">Commandes reçues: <strong>12</strong></li>
        <li className="text-sm">Services vendus: <strong>3</strong></li>
        <li className="text-sm">Articles achetés: <strong>9</strong></li>
      </ul>
    </div>
  );
};

export default UserStats;
