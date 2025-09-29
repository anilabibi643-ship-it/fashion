import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  return (
    <div>
      <section className="text-center mb-8">
        <h1 className="text-3xl font-bold text-pink-700">FashionHub</h1>
        <p className="text-gray-600 mt-2">Trendy & Stylish Collection</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ProductCard img="/shirt.jpg" title="Casual Shirt" price="$40" />
        <ProductCard img="/shoes.jpg" title="Sneakers" price="$65" />
        <ProductCard img="/bag.jpg" title="Leather Bag" price="$120" />
      </section>
    </div>
  );
}
