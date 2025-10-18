import Link from "next/link";

async function getProducts() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products`, {
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch products: ${text}`);
  }

  const data = await res.json();
  return data;
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-12 text-amber-400">
          Our Signature Brews ☕
        </h2>

        {/* Grid of Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {products.map((p: any) => (
            <Link
              key={p._id}
              href={`/products/${p._id}`}
              className="group relative bg-white/10 border border-gray-700 rounded-2xl p-5 shadow-lg hover:shadow-2xl transition-all duration-300 backdrop-blur-md hover:-translate-y-2"
            >
              {/* Product Image */}
              <div className="overflow-hidden rounded-xl">
                <img
                  src={p.image || "/coffee.jpg"}
                  alt={p.name}
                  className="w-full h-56 object-cover rounded-xl transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Product Info */}
              <div className="mt-5 text-center">
                <h3 className="text-xl font-semibold text-amber-300 group-hover:text-amber-400 transition-colors">
                  {p.name}
                </h3>
                <p className="mt-2 text-gray-300 text-sm">
                  {p.description?.slice(0, 50) || "Delicious handcrafted coffee."}
                </p>
                <p className="mt-4 text-amber-400 font-bold text-lg">
                  {p.price} EGP
                </p>
              </div>

              {/* Decorative glow */}
              <div className="absolute inset-0 rounded-2xl bg-amber-500/10 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity"></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
