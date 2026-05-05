import Link from "next/link";

export default function Page() {
  const courses = [
    {
      title: "General English",
      desc: "Build strong basic English skills step by step."
    },
    {
      title: "Speaking Practice",
      desc: "Improve fluency and confidence in real conversations."
    },
    {
      title: "Grammar Foundation",
      desc: "Simple explanations for strong grammar understanding."
    },
    {
      title: "Daily English",
      desc: "English for travel, work, and real-life situations."
    }
  ];

  const teachers = [
    {
      name: "Ms. Sevara",
      role: "English Teacher",
      level: "IELTS 7.5 • CEFR C1",
      desc: "Specialist in IELTS preparation, speaking fluency, and beginner English. Focused on simple and effective teaching methods."
    }
  ];

  const features = [
    "Beginner-friendly teaching system",
    "Small group classes",
    "Focus on speaking practice",
    "Modern learning methods",
    "Friendly environment",
    "Affordable education"
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* HEADER */}
      <header className="border-b">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-6">

          <h1 className="text-xl font-semibold text-[#1f5c49]">
            Talky English Center
          </h1>

          <Link
            href="/contact"
            className="bg-[#1f5c49] text-white px-4 py-2 rounded-md text-sm"
          >
            Contact Us
          </Link>

        </div>
      </header>

      {/* HERO */}
      <section className="text-center py-20 bg-gray-50">
        <h2 className="text-5xl font-serif text-[#1f5c49]">
          Learn English Step by Step
        </h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Talky English Center is a modern learning place for beginners who want
          to improve English speaking, grammar, and confidence.
        </p>

        <div className="mt-6 flex justify-center gap-4">
          <Link
            href="#courses"
            className="bg-[#1f5c49] text-white px-6 py-3 rounded-md"
          >
            View Courses
          </Link>

          <Link
            href="/contact"
            className="border px-6 py-3 rounded-md"
          >
            Enroll Now
          </Link>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-semibold text-[#1f5c49] mb-4">
          About Our Center
        </h3>

        <p className="text-gray-600 leading-relaxed">
          Talky English Center is designed for beginners who want to learn English
          in a simple, clear, and practical way. We focus on speaking practice,
          communication skills, and step-by-step learning.
        </p>
      </section>

      {/* COURSES */}
      <section id="courses" className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6">

          <h3 className="text-2xl font-semibold text-[#1f5c49] mb-8">
            Our Courses
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {courses.map((c, i) => (
              <div key={i} className="border bg-white p-6 rounded-md">
                <h4 className="font-semibold text-lg">{c.title}</h4>
                <p className="text-sm text-gray-600 mt-2">{c.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* TEACHERS */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">

          <h3 className="text-2xl font-semibold text-[#1f5c49] mb-8">
            Our Teachers
          </h3>

          <div className="grid md:grid-cols-2 gap-6">

            {teachers.map((t, i) => (
              <div key={i} className="border bg-gray-50 p-6 rounded-md">

                <h4 className="text-lg font-semibold">{t.name}</h4>

                <p className="text-sm text-[#1f5c49] mt-1 font-medium">
                  {t.role}
                </p>

                <p className="text-sm text-gray-600 mt-1">
                  {t.level}
                </p>

                <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                  {t.desc}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* WHY US */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6">

          <h3 className="text-2xl font-semibold text-[#1f5c49] mb-6">
            Why Choose Us
          </h3>

          <div className="grid md:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <div key={i} className="border p-4 bg-white rounded-md text-sm">
                {f}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1f5c49] text-white text-center py-16">

        <h3 className="text-3xl font-semibold">
          Start Your English Journey Today
        </h3>

        <p className="mt-3 opacity-90">
          Join Talky English Center and learn step by step
        </p>

        <Link
          href="/contact"
          className="mt-6 inline-block bg-white text-[#1f5c49] px-6 py-3 rounded-md"
        >
          Contact Us
        </Link>

      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 text-sm text-gray-500">
        © {new Date().getFullYear()} Talky English Center
      </footer>

    </div>
  );
}