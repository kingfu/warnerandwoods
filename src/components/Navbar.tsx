import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="border-b border-gray-900 bg-black">
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-12 md:py-6">
        <div className="text-xl font-bold tracking-tight">Warner & Woods</div>
        <div className="order-3 flex w-full flex-wrap justify-center gap-x-4 gap-y-2 md:order-none md:w-auto md:gap-x-8">
          {['Home', 'Books', 'Characters', 'Universe', 'Media', 'News', 'About'].map((item) => (
            <Link
              key={item}
              href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className="text-gray-300 hover:text-cyan-400 transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;