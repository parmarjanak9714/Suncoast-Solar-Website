import { Link } from "react-router-dom";
import SiteVisitForm from "../components/SiteVisitForm";
import Seo from "../components/Seo";

function Residential() {
  return (
    <div className="min-h-screen bg-[#F8FAF5]">
      <Seo
        title="Home Solar Installation in Goa | Suncoast Energy"
        description="Explore rooftop solar for your home in Goa. Learn about solar panels, battery backup and how to prepare for a Suncoast Energy site visit."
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
            RESIDENTIAL ROOFTOP SOLAR
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-green-950 leading-tight mb-6">
            Solar Power for Your Home in Goa
          </h1>

          <p className="text-gray-600 text-lg leading-8 mb-8">
            Make use of your rooftop to generate electricity for your home.
            Suncoast Energy helps homeowners explore rooftop solar based on
            their property and energy needs.
          </p>

          <a
            href="#site-visit"
            className="inline-block bg-green-800 text-white px-7 py-3 rounded-lg hover:bg-green-900"
          >
            Request a Site Visit
          </a>
        </div>

        <img
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276"
          alt="Solar panels installed on a rooftop"
          className="w-full h-80 md:h-[430px] object-cover rounded-2xl"
        />
      </section>

      <section className="bg-white px-6 md:px-16 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-green-950 mb-5">
            How Does Rooftop Solar Work?
          </h2>

          <p className="text-gray-600 leading-8">
            Rooftop solar panels capture sunlight and convert it into
            electricity. This electricity can be used by your home during the
            day. The right system depends on your roof space, electricity usage
            and property conditions.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-16 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-green-950 mb-5">
            Do You Need Battery Backup?
          </h2>

          <p className="text-gray-600 leading-8 mb-8">
            A battery may be useful if you want backup power during grid outages
            or need to use stored solar energy after sunset. If most of your
            electricity use happens during daylight hours, a battery may not be
            necessary. Your usage and backup requirements should guide this
            decision.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-green-800 mb-3">
                Solar Without Battery
              </h3>
              <p className="text-gray-600 leading-7">
                A suitable option to explore when your main goal is using solar
                electricity during the day.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-green-800 mb-3">
                Solar With Battery
              </h3>
              <p className="text-gray-600 leading-7">
                Worth considering when backup power during outages or
                electricity use after sunset is important.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 md:px-16 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-green-950 mb-5">
            Prepare for Your Site Visit
          </h2>

          <p className="text-gray-600 mb-6">
            Having these details ready can help the team understand your
            property and requirements.
          </p>

          <ul className="space-y-4 text-gray-700">
            <li>✓ Recent electricity bill, if available.</li>
            <li>✓ Approximate rooftop size and available space.</li>
            <li>✓ Details of regular electricity usage.</li>
            <li>✓ Any shading or obstacles on the rooftop.</li>
            <li>✓ Your battery backup requirements, if any.</li>
          </ul>
        </div>
      </section>

      <SiteVisitForm propertyType="Residential" />

      <footer className="bg-green-950 text-white text-center py-6">
        <p>© {new Date().getFullYear()} Suncoast Energy. Goa.</p>
      </footer>
    </div>
  );
}

export default Residential;
