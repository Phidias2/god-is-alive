export default function Loader() {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 text-center">
        <div className="w-14 h-14 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-sm text-gray-600">Chargement en cours... Dieu est à l'œuvre ✨</p>
      </div>
    );
  }