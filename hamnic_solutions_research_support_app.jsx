export default function HAMNiCSolutionsApp() {
  const services = [
    {
      title: "Thesis & Dissertation Support",
      description:
        "Professional guidance for undergraduate, masters, and PhD students from proposal development to final submission.",
      image:
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Statistical Analysis",
      description:
        "Accurate quantitative and qualitative data analysis using SPSS, STATA, Excel, and advanced research tools.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Editing & Proofreading",
      description:
        "Polished academic documents with grammar correction, formatting, clarity enhancement, and APA referencing.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Academic Writing",
      description:
        "Well-structured academic writing support tailored to university standards and research requirements.",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "SPSS Data Analysis",
      description:
        "Professional SPSS analysis, interpretation, regression, hypothesis testing, and report generation.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Research Methodology",
      description:
        "Support in developing conceptual frameworks, methodologies, research designs, and data collection tools.",
      image:
        "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop"
          alt="Research Support"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            HAMNiC Solutions
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-gray-200 leading-relaxed">
            Transforming raw data into clear, actionable insights through
            professional research support services.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold shadow-xl transition">
              Get Research Support
            </button>
            <button className="px-8 py-4 rounded-2xl bg-white hover:bg-gray-200 text-gray-900 text-lg font-semibold shadow-xl transition">
              Explore Services
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 md:px-20 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1200&auto=format&fit=crop"
            alt="Students Research"
            className="rounded-3xl shadow-2xl h-[420px] object-cover w-full"
          />

          <div>
            <h2 className="text-4xl font-bold mb-6">Why Choose HAMNiC Solutions?</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              We provide reliable and professional research support services for
              students, researchers, lecturers, and organizations. Our mission
              is to simplify academic and research processes while ensuring
              quality, accuracy, and excellence.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-5 rounded-2xl bg-blue-50 shadow-md">
                <h3 className="font-bold text-xl">500+</h3>
                <p className="text-gray-600">Research Projects Supported</p>
              </div>

              <div className="p-5 rounded-2xl bg-blue-50 shadow-md">
                <h3 className="font-bold text-xl">SPSS Experts</h3>
                <p className="text-gray-600">Advanced Data Analysis Support</p>
              </div>

              <div className="p-5 rounded-2xl bg-blue-50 shadow-md">
                <h3 className="font-bold text-xl">APA Formatting</h3>
                <p className="text-gray-600">Professional Referencing</p>
              </div>

              <div className="p-5 rounded-2xl bg-blue-50 shadow-md">
                <h3 className="font-bold text-xl">24/7 Guidance</h3>
                <p className="text-gray-600">Responsive Client Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 md:px-20 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-5xl font-bold">Our Services</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              Professional academic and research solutions designed to help you
              succeed in your thesis, dissertation, journal publication, and
              research projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition duration-300"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>

                  <button className="mt-6 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 md:px-20 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-12">What Clients Say</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg">
              <p className="text-gray-600 italic">
                “HAMNiC Solutions helped me complete my thesis with confidence.
                Their SPSS analysis and methodology support were exceptional.”
              </p>
              <h4 className="mt-6 font-bold text-lg">Master’s Student</h4>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg">
              <p className="text-gray-600 italic">
                “Professional editing and proofreading services that improved my
                dissertation significantly before submission.”
              </p>
              <h4 className="mt-6 font-bold text-lg">PhD Researcher</h4>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg">
              <p className="text-gray-600 italic">
                “The research methodology guidance was detailed, clear, and
                aligned perfectly with university standards.”
              </p>
              <h4 className="mt-6 font-bold text-lg">University Student</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 md:px-20 bg-blue-700 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">
            Ready to Transform Your Research?
          </h2>

          <p className="text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto">
            Whether you need thesis writing support, SPSS analysis, academic
            editing, or complete research consultation, HAMNiC Solutions is
            ready to help you achieve academic excellence.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <button className="px-8 py-4 rounded-2xl bg-white text-blue-700 hover:bg-gray-200 text-lg font-bold transition shadow-xl">
              Contact Us
            </button>

            <button className="px-8 py-4 rounded-2xl border border-white hover:bg-white hover:text-blue-700 text-lg font-bold transition">
              Request Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center">
        <p className="text-lg font-medium">
          © 2026 HAMNiC Solutions • Research Support Services
        </p>
        <p className="mt-2 text-sm">
          Thesis Writing • Dissertation Support • SPSS Analysis • Academic Editing
        </p>
      </footer>
    </div>
  );
}
