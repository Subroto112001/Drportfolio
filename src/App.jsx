import React from "react";
import profile from "./assets/k1755782711808.jpeg"
export default function App() {
  return (
    <div className="bg-gray-50 min-h-screen text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-pink-600 px-6 container mx-auto text-white py-8 shadow-md flex justify-between">
        <div className="  text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-bold">Dipti Rani</h1>
          <p className="text-base md:text-xl mt-2">
            MBBS Student | Dinajpur Medical College
          </p>
        </div>
        <div className=" w-[100px] h-[100px] rounded-full">
          <img
            src={profile}
            alt={profile}
            className="rounded-full w-full h-[full]"
          />
        </div>
      </header>

      {/* About Me */}
      <section className="container mx-auto px-6 py-12">
        <h2 className="text-2xl md:text-3xl font-semibold text-pink-600 mb-6">
          👩‍⚕️ About Me
        </h2>
        <p className="leading-relaxed text-base md:text-lg max-w-3xl">
          I am <span className="font-semibold">Dipti Rani</span>, a dedicated
          medical student currently studying in{" "}
          <span className="font-semibold">4th year MBBS</span> at Dinajpur
          Medical College, Bangladesh. Since my school days, I have been
          passionate about{" "}
          <span className="font-semibold">science and healthcare</span>, and my
          dream is to serve society as a skilled and compassionate doctor.
        </p>
      </section>

      {/* Education */}
      <section className="bg-gray-100 py-12">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-semibold text-pink-600 mb-6">
            🎓 Education
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white shadow p-6 rounded-lg">
              <h3 className="font-bold text-lg">MBBS</h3>
              <p>Dinajpur Medical College</p>
              <p className="text-sm text-gray-500">Currently 4th Year</p>
            </div>
            <div className="bg-white shadow p-6 rounded-lg">
              <h3 className="font-bold text-lg">HSC (Science)</h3>
              <p>Govt. Shah Abdur Rouf College</p>
            </div>
            <div className="bg-white shadow p-6 rounded-lg">
              <h3 className="font-bold text-lg">SSC (Science)</h3>
              <p>Pirganj Govt. High School</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interests & Goals */}
      <section className="container mx-auto px-6 py-12">
        <h2 className="text-2xl md:text-3xl font-semibold text-pink-600 mb-6">
          🩺 Interests & Goals
        </h2>
        <ul className="list-disc list-inside space-y-3 text-base md:text-lg">
          <li>Passionate about clinical medicine and patient care</li>
          <li>Interest in medical research and healthcare innovation</li>
          <li>
            Aspiration to specialize in a field that combines service,
            compassion, and science
          </li>
          <li>
            Committed to contributing to healthcare improvement in Bangladesh
          </li>
        </ul>
      </section>

      {/* Skills */}
      <section className="bg-gray-100 py-12">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-semibold text-pink-600 mb-6">
            ✨ Skills
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow text-center">
              Medical Knowledge
            </div>
            <div className="bg-white p-4 rounded-lg shadow text-center">
              Empathy & Communication
            </div>
            <div className="bg-white p-4 rounded-lg shadow text-center">
              Teamwork
            </div>
            <div className="bg-white p-4 rounded-lg shadow text-center">
              Adaptability
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="container mx-auto px-6 py-12 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-pink-600 mb-6">
          📍 Contact
        </h2>
        <div className="space-y-2 text-base md:text-lg">
          <p>📍 Pirganj, Bangladesh</p>
          <p>📧 dipti.rani@example.com</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-pink-600 text-white py-6 mt-12 text-center text-sm md:text-base">
        <p>
          &copy; {new Date().getFullYear()} Dipti Rani. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
