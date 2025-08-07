import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Star,StarOff, ThumbsUp, ThumbsDown, Heart, HeartOff } from "lucide-react";

import { fetchProductDetail } from '../api/product';
import Loader from '../components/Loader';
import Header from '../components/Header';
import Footer from '../components/Footer';
const ProductDetail = () => {
  const [variant, setVariant] = useState('Default');
  const [favorite, setFavorite] = useState(false);
  const { isLoading, data: product } = useQuery({
    queryKey: ['productDetail'],
    queryFn: fetchProductDetail,
  });
  console.log(777,product)
  if (isLoading) return <Loader />;

  const { title, description, price, seller, images, reviews, variants } = product;

  return (
    <>
    <Header />
    <div className="max-w-6xl mx-auto p-6">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-4">Home / {title}</div>

      {/* Top Section */}
      <div className="grid md:grid-cols-2 gap-10">
        {/* Carousel */}
        <div>
          <div className="rounded-xl overflow-hidden">
            <img
              src={images[0]}
              alt={title}
              className="w-full h-[400px] object-cover rounded-xl"
            />
          </div>
          {/* Thumbnails */}
          <div className="flex gap-2 mt-4">
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`thumb-${idx}`}
                className="w-20 h-20 object-cover rounded-lg cursor-pointer border hover:border-blue-500"
              />
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold mb-2">{title}</h1>
            <button onClick={() => setFavorite(!favorite)}>
              {favorite ? <Heart className="text-red-500" /> : <HeartOff />}
            </button>
          </div>
          <p className="text-gray-600 mb-4">{description}</p>

          <p className="text-xl font-bold mb-2">${price}</p>

          {/* Variants */}
          {variants && variants.length > 0 && (
            <div className="mb-4">
              <label className="block mb-1 font-medium">Choose Variant:</label>
              <div className="flex gap-2">
                {variants.map((v) => (
                  <button
                    key={v}
                    onClick={() => setVariant(v)}
                    className={`px-3 py-1 rounded-full border ${
                      variant === v ? 'bg-blue-600 text-white' : 'bg-white'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Seller */}
          <div className="flex items-center gap-3 mb-4">
            <img src={seller.avatar} className="w-12 h-12 rounded-full" alt="seller" />
            <div>
              <p className="font-semibold">{seller.name}</p>
              <p className="text-sm text-gray-500">
                {seller.rating} ({seller.reviewCount} reviews)
              </p>
            </div>
          </div>

          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">Add to Cart</button>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-4">Customer Reviews</h3>

        <div className="flex items-center gap-2 mb-2">
          <span className="text-3xl font-bold">{product.averageRating}</span>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((n) =>
              n <= Math.round(product.averageRating) ? (
                <Star key={n} className="text-yellow-400" />
              ) : (
                <StarOff key={n} className="text-gray-300" />
              )
            )}
          </div>
          <span className="text-gray-500 ml-2">{product.reviewCount} reviews</span>
        </div>

        {/* Progress bars */}
        {/* {[5, 4, 3, 2, 1].map((n) => {
          const percent = product.ratingDistribution[n] || 0;
          return (
            <div key={n} className="flex items-center gap-2 mb-1">
              <span className="w-5 text-sm">{n}</span>
              <div className="w-full h-2 bg-gray-200 rounded">
                <div
                  className="h-full bg-black rounded"
                  style={{ width: `${percent}%` }}
                ></div>
              </div>
              <span className="text-sm text-gray-500">{percent}%</span>
            </div>
          );
        })} */}

        {/* Review list */}
        {/* <div className="mt-6 space-y-6">
          {reviews.map((r, i) => (
            <div key={i}>
              <div className="flex items-center gap-3">
                <img src={r.avatar} alt="avatar" className="w-10 h-10 rounded-full" />
                <div>
                  <p className="font-medium">{r.name}</p>
                  <p className="text-xs text-gray-500">{r.date}</p>
                </div>
              </div>
              <div className="flex mt-1">
                {[1, 2, 3, 4, 5].map((n) =>
                  n <= r.rating ? (
                    <Start key={n} className="text-yellow-400" />
                  ) : (
                    <StarOff key={n} className="text-gray-300" />
                  )
                )}
              </div>
              <p className="text-gray-700 mt-2">{r.comment}</p>
              <div className="flex gap-4 text-sm text-gray-500 mt-1">
                <span className="flex items-center gap-1">
                  <ThumbsUp /> {r.likes}
                </span>
                <span className="flex items-center gap-1">
                  <ThumbsDown /> {r.dislikes}
                </span>
              </div>
            </div>
          ))}
        </div> */}
      </div>
    </div>
    <Footer />
    </>
  );
};

export default ProductDetail;
