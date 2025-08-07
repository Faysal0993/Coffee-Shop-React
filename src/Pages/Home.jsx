import About from "./About"


function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-red-950 min-h-[500px] flex flex-col lg:flex-row items-center justify-around px-4 py-10">
        <div className="lg:ml-20 text-center lg:text-left max-w-xl">
          <span className="text-2xl text-orange-400 font-light italic block mb-2">Best Coffee</span>
          <h1 className="text-3xl md:text-4xl text-white font-semibold mb-4">
            Make Your Day Great With Our Special Coffee
          </h1>
          <p className="text-white mb-6">
            Lorem ipsum dolor sit amet expedita consectetur. Recusandae quia neque dolorum modi? Ab temporibus ad nesciunt.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="bg-amber-400 py-3 px-8 text-lg rounded-3xl">Order Now</button>
            <button className="bg-red-900 py-3 px-8 text-lg rounded-3xl text-white border-2 border-black">
              Contact Us
            </button>
          </div>
        </div>

        <img
          className="w-64 h-64 md:w-80 md:h-80 mt-8 lg:mt-0 rounded-full object-cover"
          src="https://i.pinimg.com/736x/76/43/7a/76437a36ddc3339fc98d50da15287dc0.jpg"
          alt="coffee"
        />
      </div>

      {/* Gallery Section */}
      <div className="bg-gray-900 text-white py-12 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            "https://i.pinimg.com/736x/09/1b/3e/091b3e2ca4abe3ee86d3b5126692af20.jpg",
            "https://i.pinimg.com/736x/bd/25/dd/bd25ddc5e8c11524774024fb0517ebcd.jpg",
            "https://i.pinimg.com/736x/50/4f/ff/504fffcbc73a1d6f2a48553beba78a1b.jpg",
            "https://i.pinimg.com/736x/d1/af/10/d1af10269f4d206a8c86f511450b1d96.jpg",
            "https://i.pinimg.com/736x/93/11/bf/9311bf4aecfc3bbb5f41e8e16a085988.jpg",
            "https://i.pinimg.com/736x/a6/27/d0/a627d073bc4d78aedc9f756bc0cdde20.jpg",
          ].map((url, index) => (
            <div key={index} className="text-center">
              <img className="w-full h-72 object-cover rounded-lg mb-4" src={url} alt={`coffee-${index}`} />
              <h2 className="text-lg font-semibold">Hot Beverage</h2>
              <p className="text-sm">Sweet Coffee And Peace House</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;
