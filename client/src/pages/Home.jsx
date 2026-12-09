
import { Link } from "react-router-dom";
import Seo from "../components/Seo";

function Home() {
  return (
    <div className="min-h-screen bg-[#F8FAF5]">
      <Seo
        title="Home Solar Installation in Goa | Suncoast Energy"
        description="Discover rooftop solar solutions for your home or business with Suncoast Energy in Goa."
      />
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 md:px-16 py-5 bg-white">
        <h1 className="text-2xl font-bold text-green-800">
          Suncoast<span className="text-yellow-500">.</span>
        </h1>

        <div className="hidden md:flex gap-8 items-center">
          <Link to="/" className="text-gray-700 hover:text-green-700">Home</Link>
          <Link to="/residential-solar" className="text-gray-700 hover:text-green-700">Residential</Link>
          <Link to="/commercial-solar" className="text-gray-700 hover:text-green-700">Commercial</Link>
        </div>

        <a href="#contact" className="bg-green-800 text-white px-5 py-3 rounded-full text-sm hover:bg-green-700">
          Request a Visit
        </a>
      </nav>

      {/* Hero Section */}
      <section className="px-6 md:px-16 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-green-700 font-semibold mb-5">
              ROOFTOP SOLAR • GOA
            </p>

            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Power your property with the <span className="text-green-700">sun.</span>
            </h2>

            <p className="text-gray-600 text-lg mt-6 leading-8">
              Discover rooftop solar solutions for your home or business
              with Suncoast Energy in Goa.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/residential-solar"
                className="bg-green-800 text-white px-6 py-4 rounded-full hover:bg-green-700"
              >
                Explore Home Solar
              </Link>

              <Link
                to="/commercial-solar"
                className="border border-green-800 text-green-800 px-6 py-4 rounded-full hover:bg-green-50"
              >
                Explore Business Solar
              </Link>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1000"
              alt="Rooftop solar panels generating clean energy"
              className="w-full h-[320px] md:h-[480px] object-cover rounded-3xl shadow-lg"
            />
          </div>

        </div>
      </section>

      {/* Solar Options */}
      <section className="px-6 md:px-16 py-16 bg-white">
        <div className="text-center mb-12">
          <p className="text-green-700 font-semibold">OUR SOLAR SOLUTIONS</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Solar designed for your property
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="rounded-2xl overflow-hidden border border-gray-200">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900"
              alt="Modern residential property"
              className="w-full h-64 object-cover"
            />

            <div className="p-7">
              <h3 className="text-2xl font-bold">Residential Solar</h3>

              <p className="text-gray-600 mt-3 leading-7">
                Explore rooftop solar for your home, understand battery
                backup options and prepare for a site visit.
              </p>

              <Link
                to="/residential-solar"
                className="inline-block mt-6 text-green-800 font-semibold"
              >
                Explore Home Solar →
              </Link>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-gray-200">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900"
              alt="Commercial building"
              className="w-full h-64 object-cover"
            />

            <div className="p-7">
              <h3 className="text-2xl font-bold">Commercial Solar</h3>

              <p className="text-gray-600 mt-3 leading-7">
                Explore rooftop solar options for commercial buildings
                and business operations.
              </p>

              <Link
                to="/commercial-solar"
                className="inline-block mt-6 text-green-800 font-semibold"
              >
                Explore Business Solar →
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-green-900 text-white px-6 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to explore solar for your property?
        </h2>

        <p className="mt-4 text-green-100">
          Request a site visit and discuss your solar options with Suncoast Energy.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Link to="/residential-solar" className="bg-white text-green-900 px-6 py-3 rounded-full font-semibold">
            Home Solar
          </Link>

          <Link to="/commercial-solar" className="bg-white text-green-900 px-6 py-3 rounded-full font-semibold">
            Business Solar
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-white text-center py-7">
        <p className="font-semibold">Suncoast Energy</p>
        <p className="text-gray-400 text-sm mt-2">
          Goa | info@suncoastenergy.in
        </p>
      </footer>

    </div>
  );
}

export default Home;
