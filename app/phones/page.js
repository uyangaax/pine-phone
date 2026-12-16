import Link from "next/link";

export default async function Phones() {
  const response = await fetch(
    "https://dummyjson.com/products/category/smartphones",
  );

  if (!response.ok) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Утасны мэдээлэл авахад алдаа гарлаа
      </div>
    );
  }

  const data = await response.json();
  // data.products ni null eswel undfined baiwal hooson massiv ashiglana ingheer phones[0] deer aldaa garahgui
  const phones = data.products ?? [];

  return (
    <main className="min-h-screen bg-[#080d1b] text-white px-5 py-12 sm:px-10">
      {/* Header */}
      <section className="max-w-7xl mx-auto mb-14 text-center">
        <p className="text-purple-400 uppercase tracking-[5px] text-sm font-semibold mb-4">
          Premium Collection
        </p>

        <h1 className="text-4xl sm:text-6xl font-extrabold mb-5">
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Our Smartphones
          </span>
        </h1>

        <p className="text-slate-400 text-base sm:text-lg">
          Өөрт тохирох ухаалаг утсаа сонгоорой.
        </p>

        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-7 rounded-full"></div>
      </section>

      {/* Phone Cards */}
      <section className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold">📱 Бүх утас</h2>

          <p className="text-slate-400 text-sm">{phones.length} бүтээгдэхүүн</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {phones.map((phone) => (
            <Link
              key={phone.id}
              href={`/phones/${phone.id}`}
              className="group relative bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700/60 rounded-3xl p-5 overflow-hidden hover:border-purple-500/70 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-950/40 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative bg-gradient-to-br from-slate-700/50 to-slate-950 rounded-2xl h-56 flex items-center justify-center mb-6 overflow-hidden">
                <div className="absolute w-40 h-40 bg-purple-500/10 blur-3xl rounded-full group-hover:bg-purple-500/25 transition-all"></div>

                <img
                  src={phone.thumbnail}
                  alt={phone.title}
                  className="relative z-10 h-48 w-full object-contain group-hover:scale-110 transition-transform duration-500"
                />

                <span className="absolute top-3 left-3 text-xs bg-purple-500/20 text-purple-300 border border-purple-400/20 px-3 py-1 rounded-full">
                  Smartphone
                </span>
              </div>

              {/* Product Info */}
              <div className="space-y-3">
                <h2 className="text-lg font-bold group-hover:text-purple-400 transition-colors line-clamp-1">
                  {phone.title}
                </h2>

                <p className="text-sm text-slate-400 line-clamp-2 min-h-10">
                  {phone.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Үнэ</p>

                    <p className="text-2xl font-extrabold text-white">
                      ${phone.price}
                    </p>
                  </div>

                  <div className="w-11 h-11 rounded-full bg-purple-600 flex items-center justify-center group-hover:bg-pink-500 group-hover:scale-110 transition-all">
                    <span className="text-xl">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Back Button */}
      <div className="text-center mt-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-slate-700 text-slate-300 hover:text-white hover:border-purple-500 hover:bg-purple-500/10 transition-all"
        >
          ← Нүүр хуудас руу буцах
        </Link>
      </div>
    </main>
  );
}
