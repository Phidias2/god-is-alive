
import React from 'react';

const EditProfileForm = () => {
  return (
    <div className="bg-white shadow rounded p-4">
      <h2 className="text-lg font-bold mb-4">Modifier mon profil</h2>
      <form className="space-y-3">
        <input className="w-full p-2 border rounded" placeholder="Nom complet" />
        <input className="w-full p-2 border rounded" placeholder="Email" />
        <input className="w-full p-2 border rounded" placeholder="Téléphone" />
        <textarea className="w-full p-2 border rounded" placeholder="Bio / Description" />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Sauvegarder</button>
      </form>
    </div>
  );
};

export default EditProfileForm;
