import Image from "next/image";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  description: string;
  isComposite?: boolean;
}

const products: Product[] = [
  {
    id: 1,
    name: "Heirloom tomato",
    price: "$5.99 / lb",
    image: "/images/Tomato.png",
    description: "Grown in San Juan Capistrano, CA",
    isComposite: true,
  },
  {
    id: 2,
    name: "Organic ginger",
    price: "$12.99 / lb",
    image: "/images/Ginger.png",
    description: "Grown in Huntington Beach, CA",
    isComposite: true,
  },
];

export default function ProducePage() {
  return (
    <main className="min-h-[1024px] max-w-[1440px] mx-auto bg-white px-6 md:px-12 lg:px-24 py-8">
      {/* Header */}
      <header className="flex items-center border-b border-gray-50 pb-6">
        <div className="text-[#426B1F] text-[32px] font-[family-name:var(--font-newsreader)] font-medium leading-none tracking-[-1px]">
          World Peas
        </div>
        <nav className="hidden md:flex items-center gap-10 ml-auto mr-12 text-[#000000] font-normal text-base leading-[1.3] font-sans">
          <a href="#" className="hover:text-[#4B6A2A] transition-colors">Shop</a>
          <a href="#" className="hover:text-[#4B6A2A] transition-colors">Newstand</a>
          <a href="#" className="hover:text-[#4B6A2A] transition-colors">Who we are</a>
          <a href="#" className="hover:text-[#4B6A2A] transition-colors">My profile</a>
        </nav>
        <button className="bg-[#426B1F] text-white px-6 py-2 rounded-lg font-sans font-semibold text-base leading-[1.3] shadow-sm hover:bg-[#365619] transition-all">
          Basket (3)
        </button>
      </header>

      {/* Title & Filters Section */}
      <section className="mt-[76px] mb-12">
        <div className="flex flex-col lg:flex-row lg:items-baseline justify-between mb-8 gap-y-6">
          <div className="flex flex-col md:flex-row md:items-baseline gap-6">
            <h1 className="text-[64px] !font-[family-name:var(--font-newsreader)] font-normal text-black leading-[1.2] tracking-[-2px]">Produce</h1>
            <div className="flex items-center gap-3 text-[#5C5C5C] text-xl">
              <span className="font-medium text-black text-[20px] leading-[1.3] tracking-[0] font-sans">Fresh</span>
              <span className="text-black font-light font-sans">—</span>
              <span className="font-light text-black leading-[1.2] font-sans">August 21, 2023</span>
            </div>
          </div>
          
          {/* Filter Toggles - Pushed to the right */}
          <div className="flex items-center gap-3 self-end lg:self-baseline mb-1">
            <button className="bg-[#4B6A2A] text-white px-6 py-2 rounded-full text-sm font-bold shadow-md hover:bg-opacity-90 transition-all">
              Default
            </button>
            <button className="border border-gray-200 text-[#1C1C1C] px-6 py-2 rounded-full text-sm font-bold hover:bg-gray-50 transition-colors">
              A-Z
            </button>
            <button className="border border-gray-200 text-[#1C1C1C] px-6 py-2 rounded-full text-sm font-bold hover:bg-gray-50 transition-colors">
              List view
            </button>
          </div>
        </div>
        <div className="h-px bg-gray-100 w-full" />
      </section>

      {/* Product Grid */}
      <section className="flex flex-wrap gap-12 max-w-6xl">
        {products.map((product) => (
          <div key={product.id} className="group cursor-pointer">
            <div className={`relative w-[395px] h-[444px] mb-6 overflow-hidden rounded-[40px] shadow-sm transition-all duration-300 group-hover:shadow-lg ${product.isComposite ? '' : 'bg-[#F7F7F7]'}`}>
              <Image
                src={product.image}
                alt={product.name}
                fill
                quality={100}
                unoptimized={true}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="395px"
              />
            </div>
            {!product.isComposite && (
              <>
                <h2 className="text-xl font-bold text-[#1C1C1C]">{product.name}</h2>
                <p className="text-[#4B6A2A] font-bold text-lg">{product.price}</p>
                <p className="text-[#5C5C5C] text-sm mt-1">{product.description}</p>
              </>
            )}
          </div>
        ))}
      </section>
    </main>
  );
}
