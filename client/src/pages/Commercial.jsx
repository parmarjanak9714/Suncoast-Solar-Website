import { Link } from "react-router-dom";
import SiteVisitForm from "../components/SiteVisitForm";
import Seo from "../components/Seo";

function Commercial() {
  return (
    <div className="min-h-screen bg-[#F8FAF5]">
      <Seo
        title="Commercial Solar Installation in Goa | Suncoast Energy"
        description="Explore rooftop solar for hotels and resorts in Goa. Understand roof suitability, electricity usage and how to prepare for a commercial solar site visit."
      />
      <nav className="bg-white px-6 md:px-16 py-5 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-green-800">
          Suncoast<span className="text-yellow-500">.</span>
        </Link>

        <Link to="/" className="text-green-800 font-medium hover:underline">
          Home
        </Link>
      </nav>

      <section className="px-6 md:px-16 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-green-700 font-semibold mb-3">
            COMMERCIAL ROOFTOP SOLAR
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-green-950 leading-tight mb-6">
            Solar Solutions for Hotels and Resorts in Goa
          </h1>

          <p className="text-gray-600 text-lg leading-8 mb-8">
            Hotels and resorts use electricity for air conditioning, lighting,
            water heating, pumps and daily operations. Rooftop solar can help
            businesses use their available roof space to generate electricity.
          </p>

          <a
            href="#site-visit"
            className="inline-block bg-green-800 text-white px-7 py-3 rounded-lg hover:bg-green-900"
          >
            Request a Site Visit
          </a>
        </div>

        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
          alt="Hotel resort in Goa"
          className="w-full h-80 md:h-[430px] object-cover rounded-2xl"
        />
      </section>

      <section className="bg-white px-6 md:px-16 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-green-950 mb-5">
            Why Consider Solar for Your Hotel?
          </h2>

          <p className="text-gray-600 leading-8 mb-6">
            Hotel operations can involve electricity use throughout the day and
            night. Solar can contribute to daytime electricity needs, depending
            on the property's system design and usage.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-green-800 mb-3">
                Understand Your Energy Use
              </h3>
              <p className="text-gray-600 leading-7">
                Review electricity bills and identify major loads such as air
                conditioning, lighting and water pumps.
              </p>
            </div>

            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-green-800 mb-3">
                Make Use of Rooftop Space
              </h3>
              <p className="text-gray-600 leading-7">
                Available roof area, shade, structure and site conditions help
                determine whether solar installation is suitable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-16 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-green-950 mb-5">
            What Should Hotel Owners Consider?
          </h2>

          <div className="space-y-5 text-gray-600 leading-8">
            <p>
              <strong className="text-green-900">Roof suitability:</strong>{" "}
              Check available roof space, shading and structural suitability
              before planning an installation.
            </p>

            <p>
              <strong className="text-green-900">Operating hours:</strong>{" "}
              Understand when the hotel uses the most electricity and compare
              that with expected solar generation hours.
            </p>

            <p>
              <strong className="text-green-900">Backup requirements:</strong>{" "}
              Identify which essential operations need power during grid
              outages. Battery backup requirements should be assessed
              separately.
            </p>

            <p>
              <strong className="text-green-900">Installation planning:</strong>{" "}
              Consider guest comfort, access to the roof and the hotel's daily
              operations when planning installation work.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 md:px-16 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-green-950 mb-5">
            Prepare for a Site Visit
          </h2>

          <p className="text-gray-600 mb-6">
            Hotel owners or facility managers can prepare these details:
          </p>

          <ul className="space-y-4 text-gray-700">
            <li>✓ Recent electricity bills, if available.</li>
            <li>✓ Approximate available rooftop area.</li>
            <li>✓ Major electrical loads and operating hours.</li>
            <li>✓ Details of shading or rooftop obstacles.</li>
            <li>✓ Essential backup power requirements.</li>
          </ul>
        </div>
      </section>

      <SiteVisitForm propertyType="Commercial" />

      <footer className="bg-green-950 text-white text-center py-6">
        <p>© {new Date().getFullYear()} Suncoast Energy. Goa.</p>
      </footer>
    </div>
  );
}

export default Commercial;
