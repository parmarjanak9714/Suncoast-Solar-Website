
import { useState } from "react";

function SiteVisitForm({ propertyType }) {
  const [formData, setFormData] = useState({
    name: "",
    contactMethod: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://suncoast-solar-website.onrender.com/?utm_source=chatgpt.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            propertyType,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }

      setMessage("Your site visit request was submitted successfully!");
      setFormData({ name: "", contactMethod: "" });
    } catch (error) {
      setMessage(error.message || "Unable to submit request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="site-visit" className="bg-green-50 py-16 px-5">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm p-6 md:p-10">
        <h2 className="text-3xl font-bold text-green-900 mb-3">
          Request a Site Visit
        </h2>

        <p className="text-gray-600 mb-8">
          Share your details and our team can discuss your property’s solar requirements.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">
              Your Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Contact Method (Email or Phone)
            </label>
            <input
              type="text"
              name="contactMethod"
              value={formData.contactMethod}
              onChange={handleChange}
              required
              placeholder="Enter email or phone number"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-800 hover:bg-green-900 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition"
          >
            {loading ? "Submitting..." : "Request Site Visit"}
          </button>

          {message && (
            <p role="status" className="text-sm text-green-800">
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default SiteVisitForm;
