import Link from "next/link";

const featuredDishes = [
  {
    name: "Grilled Salmon",
    price: "฿320",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Creamy Pasta",
    price: "฿240",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Fresh Salad",
    price: "฿180",
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function HomePage() {
  return (
    <main className="bg-gradient-to-b from-orange-50 via-white to-orange-50">
      <section className="grid min-h-[calc(100vh-80px)] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-[135px] lg:py-16">
        <div>
          <span className="inline-flex rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-medium text-orange-600 shadow-sm">
            Welcome to RestoHouse
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl">
            Delicious food for
            <span className="block text-orange-500">every special moment</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-neutral-600 sm:text-lg">
            Discover fresh ingredients, beautifully crafted dishes, and a warm
            dining experience made for family, friends, and unforgettable nights
            out.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/menu"
              className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-orange-600"
            >
              Explore Menu
            </Link>
            <Link
              href="/reservation"
              className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-800 transition hover:border-orange-300 hover:bg-orange-50"
            >
              Reserve a Table
            </Link>
          </div>

          <div className="mt-10 grid max-w-md grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
              <p className="text-2xl font-bold text-neutral-900">4.9★</p>
              <p className="mt-1 text-sm text-neutral-500">Customer Rating</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
              <p className="text-2xl font-bold text-neutral-900">50+</p>
              <p className="mt-1 text-sm text-neutral-500">Signature Dishes</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
              <p className="text-2xl font-bold text-neutral-900">24/7</p>
              <p className="mt-1 text-sm text-neutral-500">Online Booking</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-orange-200/60 blur-2xl" />
          <div className="absolute -bottom-8 -right-4 h-28 w-28 rounded-full bg-amber-200/60 blur-2xl" />

          <div className="relative overflow-hidden rounded-[32px] bg-white p-3 shadow-2xl ring-1 ring-black/5">
            <div
              className="h-[420px] rounded-[28px] bg-cover bg-center sm:h-[520px]"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80')",
              }}
            />

            <div className="absolute bottom-7 left-7 right-7 rounded-3xl bg-white/85 p-5 shadow-lg backdrop-blur">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-orange-600">
                    Chef&apos;s Special
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-neutral-900">
                    Signature Seafood Platter
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    Freshly prepared seafood with premium ingredients and a rich,
                    modern presentation.
                  </p>
                </div>

                <div className="rounded-2xl bg-neutral-900 px-4 py-3 text-white shadow-sm">
                  <p className="text-xs text-neutral-300">Starting at</p>
                  <p className="text-lg font-bold">฿490</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-[135px]">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-orange-600">Popular Picks</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900">
              Featured Dishes
            </h2>
          </div>

          <Link
            href="/menu"
            className="hidden text-sm font-semibold text-neutral-700 transition hover:text-orange-600 sm:inline-flex"
          >
            View Full Menu →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredDishes.map((dish) => (
            <article
              key={dish.name}
              className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className="h-64 bg-cover bg-center"
                style={{ backgroundImage: `url('${dish.image}')` }}
              />
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-neutral-900">
                      {dish.name}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-500">
                      Fresh ingredients, balanced flavor, and a beautiful finish.
                    </p>
                  </div>
                  <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600">
                    {dish.price}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-[135px]">
        <div className="rounded-[32px] bg-neutral-900 px-6 py-10 text-white shadow-xl sm:px-10 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-medium text-orange-300">
                Reserve Your Table
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Make every meal feel like an occasion.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-neutral-300 sm:text-base">
                Whether it&apos;s a casual lunch or a special dinner, book your
                table in seconds and enjoy a smooth dining experience.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Link
                href="/reservation"
                className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Book Now
              </Link>
              <Link
                href="/menu"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Browse Menu
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}