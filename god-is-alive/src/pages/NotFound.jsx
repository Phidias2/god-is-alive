import React from "react";
import Lottie from "lottie-react";
import animationData from "./empty-box.json"; // Assure-toi de mettre un JSON animé ici

export default function Page404() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6">
      <div className="w-full max-w-md">
        <Lottie animationData={animationData} loop autoplay />
      </div>
      <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mt-6">
        Oups ! Page introuvable
      </h1>
      <p className="text-lg text-gray-500 mt-4 text-center max-w-md">
        Le produit, service ou annonce que vous cherchez semble s’être volatilisé...
      </p>
      <a
        href="/"
        className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Retour à l'accueil
      </a>
    </div>
  );
}
