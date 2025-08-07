import { Product } from "../interfaces/product";

export const products: Product[]  = [
    {
      title: "Handmade Jewelry",
      desc: "Unique, handcrafted jewelry pieces.",
      img: "https://picsum.photos/600/300?random=1",
    },
    {
      title: "Custom Pet Portraits",
      desc: "Custom portraits of your beloved pets.",
      img: "https://picsum.photos/600/300?random=2",
    },
    {
      title: "Vintage Clothing",
      desc: "Curated collection of vintage clothing.",
      img: "https://picsum.photos/600/300?random=3",
    },
    {
      title: "Home Decor Items",
      desc: "Stylish and unique home decor items.",
      img: "https://picsum.photos/600/300?random=4",
    },
    {
      title: "Digital Art Prints",
      desc: "High-quality digital art prints.",
      img: "https://picsum.photos/600/300?random=5",
    },
    {
      title: "Personalized Gifts",
      desc: "Personalized gifts for any occasion.",
      img: "https://picsum.photos/600/300?random=6",
    },
    {
      title: "Upcycled Furniture",
      desc: "Revamped and upcycled furniture.",
      img: "https://picsum.photos/600/300?random=7",
    },
    {
      title: "Artisan Soaps",
      desc: "Handmade soaps with natural ingredients.",
      img: "https://picsum.photos/600/300?random=8",
    },
  ];

  export const product: any = {
    title: "Hello world",
    images: ["https://picsum.photos/600/300?random=7","https://picsum.photos/600/300?random=8"],
    price:100,
    seller: {
      avatar:"https://gravatar.com/avatar/5",
      name:"Test",
      rating: 3,
      reviewCount: 100
    },
    product:{
      averageRating:3,
      reviewCount: 112,
      ratingDistribution: [10,20,30,40,50]
    }
  }
  export default products