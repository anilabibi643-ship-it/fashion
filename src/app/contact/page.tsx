export default function ContactPage() {
  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-pink-700 mb-4">Contact Us</h1>
      <p className="mb-4 text-gray-700">
        Have questions or want to place an order? Get in touch with us!
      </p>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 border rounded-lg focus:ring focus:ring-pink-200"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-2 border rounded-lg focus:ring focus:ring-pink-200"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-2 border rounded-lg focus:ring focus:ring-pink-200"
          rows={4}
        />
        <button className="bg-pink-700 text-white px-4 py-2 rounded-lg hover:bg-pink-800">
          Send
        </button>
      </form>
    </div>
  );
}
