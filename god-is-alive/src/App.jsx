import React from "react";
import { ChevronDown } from "lucide-react";
import Button from "./components/Button";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { fetchProducts } from './api/product';
import { useQuery } from '@tanstack/react-query'
import Loader from "./components/Loader";
import Card from "./components/Card";
export default function App() {
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => fetchProducts(),
  });
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Header />
      {loading && <Loader />}
      <main className="px-8 py-10 max-w-7xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6">Explore Services & Products</h1>

        <div className="flex gap-4 flex-wrap mb-8">
          {['Category', 'Price', 'Rating', 'Sort By'].map((label) => (
            <Button key={label} variant="outline" className="flex items-center gap-2">
              {label} <ChevronDown className="w-4 h-4" />
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((item, idx) => (
            <div key={idx} className="rounded-lg border overflow-hidden shadow-sm hover:shadow-md transition">
              <Card item={item} />
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}