type Props = {
  img: string;
  title: string;
  price: string;
};

export default function ProductCard({ img, title, price }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-md p-3 text-center hover:scale-105 transition">
      <img
        src={img}
        alt={title}
        className="w-full h-40 object-cover rounded-lg"
      />
      <h2 className="mt-2 font-medium">{title}</h2>
      <p className="text-lg font-bold text-pink-700">{price}</p>
    </div>
  );
}
