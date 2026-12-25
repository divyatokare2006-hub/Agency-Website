"use client";


export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B1220] text-white">

      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
        <h1 className="text-2xl font-bold tracking-wide">
          YOUR<span className="text-cyan-400">BRAND.</span>
        </h1>

        <div className="hidden gap-8 text-sm text-gray-300 md:flex">
          <a href="#home" className="hover:text-cyan-400">Home</a>
          <a href="#services" className="hover:text-cyan-400">Services</a>
          <a href="#about" className="hover:text-cyan-400">About</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
        </div>

        <a
          href="#contact"
          className="rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#0B1220] hover:bg-cyan-300"
        >
          Let&apos;s Talk
        </a>
      </nav>

      {/* Hero Section */}
      {/* Hero Section */}
<section
  id="home"
  className="relative overflow-hidden px-6 py-24 md:py-32"
>
  <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">

    {/* Left Content */}
    <div>
      <p className="mb-6 inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-400">
        DIGITAL INNOVATION STUDIO
      </p>

      <h2 className="text-5xl font-bold leading-tight md:text-7xl">
        We Build Your
        <span className="block text-cyan-400">
          Digital Presence.
        </span>
      </h2>

      <p className="mt-7 max-w-xl text-lg leading-8 text-gray-400">
        We help businesses grow with modern websites, creative design
        and innovative digital solutions.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="#contact"
          className="rounded-lg bg-cyan-400 px-7 py-4 font-semibold text-[#0B1220] transition hover:bg-cyan-300"
        >
          Start a Project →
        </a>

        <a
          href="#services"
          className="rounded-lg border border-gray-600 px-7 py-4 font-semibold transition hover:border-cyan-400"
        >
          Explore Services
        </a>
      </div>
    </div>

    {/* Right Visual */}
    <div className="relative flex items-center justify-center">
      <div className="absolute h-72 w-72 rounded-full bg-cyan-400/20 blur-[100px]"></div>

      <div className="relative w-full max-w-md rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#172B43] to-[#0B1220] p-8 shadow-2xl shadow-cyan-950/40">

        <div className="mb-10 flex items-center justify-between">
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400"></span>
            <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
            <span className="h-3 w-3 rounded-full bg-green-400"></span>
          </div>

          <span className="text-xs tracking-widest text-gray-400">
            DIGITAL SOLUTIONS
          </span>
        </div>

        <div className="space-y-5">
          <div className="h-3 w-2/3 rounded-full bg-cyan-400"></div>
          <div className="h-3 w-full rounded-full bg-gray-600"></div>
          <div className="h-3 w-4/5 rounded-full bg-gray-700"></div>

          <div className="grid grid-cols-2 gap-4 pt-8">
            <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-5">
              <p className="text-3xl font-bold text-cyan-400">01</p>
              <p className="mt-2 text-sm text-gray-400">Creative Design</p>
            </div>

            <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-5">
              <p className="text-3xl font-bold text-cyan-400">02</p>
              <p className="mt-2 text-sm text-gray-400">Smart Technology</p>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-gray-700 bg-[#0B1220] p-4">
          <p className="text-sm text-gray-400">Building the future,</p>
          <p className="mt-1 font-semibold text-white">
            One idea at a time.
          </p>
        </div>

      </div>
    </div>

  </div>
</section>


{/* Our Work Section */}
<section id="work" className="bg-[#0B1220] px-6 py-24">
  <div className="mx-auto max-w-7xl">

    <div className="mb-14 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
        Our Portfolio
      </p>

      <h2 className="text-3xl font-bold text-white md:text-5xl">
        Projects That Make an Impact
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-slate-400">
        Explore the digital experiences and solutions we&apos;ve been working on.
      </p>
    </div>

    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {/* Project 1 */}
<div className="group overflow-hidden rounded-2xl border border-slate-800 bg-[#101D30] transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50">
  <div className="flex h-52 items-center justify-center bg-gradient-to-br from-cyan-500/20 to-blue-600/20">
    <span className="text-5xl">📥</span>
  </div>

  <div className="p-7">
    <p className="text-sm font-medium text-cyan-400">Web Application</p>
    <h3 className="mt-3 text-xl font-bold text-white">
      Lead Inbox Prototype
    </h3>
    <p className="mt-3 text-sm leading-6 text-slate-400">
      A lead management application with search, filtering and lead status
      tracking to organize business enquiries.
    </p>
    <a
      href="https://lead-inbox-prototype.onrender.com"
      target="_blank"
      rel="noopener noreferrer"
      className="mt-5 inline-block text-sm font-semibold text-cyan-400 hover:text-cyan-300"
    >
      View Project →
    </a>
  </div>
</div>

{/* Project 2 */}
<div className="group overflow-hidden rounded-2xl border border-slate-800 bg-[#101D30] transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50">
  <div className="flex h-52 items-center justify-center bg-gradient-to-br from-purple-500/20 to-pink-600/20">
    <span className="text-5xl">🚗</span>
  </div>

  <div className="p-7">
    <p className="text-sm font-medium text-cyan-400">Team Project · In Progress</p>
    <h3 className="mt-3 text-xl font-bold text-white">
      Vehicle Rental Platform
    </h3>
    <p className="mt-3 text-sm leading-6 text-slate-400">
      A vehicle rental platform featuring vehicle listings, individual
      vehicle details and booking workflows.
    </p>
  </div>
</div>

{/* Project 3 */}
<div className="group overflow-hidden rounded-2xl border border-slate-800 bg-[#101D30] transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50">
  <div className="flex h-52 items-center justify-center bg-gradient-to-br from-emerald-500/20 to-teal-600/20">
    <span className="text-5xl">📊</span>
  </div>

  <div className="p-7">
    <p className="text-sm font-medium text-cyan-400">Machine Learning</p>
    <h3 className="mt-3 text-xl font-bold text-white">
      Customer Churn Prediction
    </h3>
    <p className="mt-3 text-sm leading-6 text-slate-400">
      A machine learning project that predicts customer churn using
      data preprocessing and classification models.
    </p>
    <a
  href="https://github.com/divyatokare2006-hub/Customer-Churn-Prediction"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-5 inline-block text-sm font-semibold text-cyan-400 hover:text-cyan-300"
>
  View on GitHub →
</a>
  </div>
</div>

    </div>
  </div>
</section>
      
      {/* About Section */}
      <section id="about" className="relative overflow-hidden px-6 py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-16 md:grid-cols-2">

            {/* Left Content */}
            <div>
              <p className="mb-5 text-sm font-semibold tracking-widest text-cyan-400">
                ABOUT OUR AGENCY
              </p>

              <h2 className="text-4xl font-bold leading-tight md:text-6xl">
                Technology Meets
                <span className="block text-cyan-400">
                  Creativity.
                </span>
              </h2>

              <p className="mt-7 text-lg leading-8 text-gray-400">
                We are a team of passionate developers and creative
                thinkers focused on helping businesses establish
                their digital presence.
              </p>

              <p className="mt-5 leading-8 text-gray-400">
                From building websites to exploring innovative
                technology, we believe in creating practical
                solutions that bring ideas to life.
              </p>

              <a
                href="#contact"
                className="mt-9 inline-block rounded-lg border border-cyan-400 px-7 py-4 font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-[#0B1220]"
              >
                Let&apos;s Work Together →
              </a>
            </div>

            {/* Right Content */}
            <div className="grid gap-5 sm:grid-cols-2">

              <div className="rounded-2xl border border-gray-700 bg-[#101D30] p-7 transition hover:border-cyan-400">
                <div className="mb-5 text-3xl text-cyan-400">✦</div>
                <h3 className="mb-3 text-xl font-bold">Creativity</h3>
                <p className="leading-7 text-gray-400">
                  We bring fresh ideas and thoughtful design
                  into every project.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-700 bg-[#101D30] p-7 transition hover:border-cyan-400 sm:mt-12">
                <div className="mb-5 text-3xl text-cyan-400">⌘</div>
                <h3 className="mb-3 text-xl font-bold">Technology</h3>
                <p className="leading-7 text-gray-400">
                  We use modern tools to build useful
                  digital experiences.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-700 bg-[#101D30] p-7 transition hover:border-cyan-400">
                <div className="mb-5 text-3xl text-cyan-400">◇</div>
                <h3 className="mb-3 text-xl font-bold">Collaboration</h3>
                <p className="leading-7 text-gray-400">
                  We value communication and teamwork
                  throughout every project.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-700 bg-[#101D30] p-7 transition hover:border-cyan-400 sm:mt-12">
                <div className="mb-5 text-3xl text-cyan-400">↗</div>
                <h3 className="mb-3 text-xl font-bold">Growth</h3>
                <p className="leading-7 text-gray-400">
                  We focus on solutions that help businesses
                  move forward.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      
      {/* Contact Section */}
      <section id="contact" className="bg-[#101D30] px-6 py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">
            <p className="mb-4 text-sm font-semibold tracking-widest text-cyan-400">
              GET IN TOUCH
            </p>

            <h2 className="text-4xl font-bold md:text-6xl">
              Let&apos;s Build Something
              <span className="block text-cyan-400">
                Amazing Together.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-400">
              Have a project in mind? Tell us about your idea.
              Let&apos;s explore how we can bring it to life.
            </p>
          </div>

          <div className="mx-auto max-w-3xl rounded-3xl border border-gray-700 bg-[#0B1220] p-8 md:p-12">

            <form
              onSubmit={(e) => {
                e.preventDefault();

                const form = e.currentTarget;
                const data = new FormData(form);

                const subject = encodeURIComponent(
                  "New Project Inquiry"
                );

                const body = encodeURIComponent(
                  `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nService: ${data.get("service")}\nProject Details: ${data.get("message")}`
                );

                window.location.href =
                  `mailto:hello@example.com?subject=${subject}&body=${body}`;
              }}
              className="space-y-6"
            >

              <div className="grid gap-6 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Your Name
                  </label>

                  <input
                    required
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-gray-700 bg-[#101D30] px-4 py-4 text-white outline-none transition focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Email Address
                  </label>

                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-gray-700 bg-[#101D30] px-4 py-4 text-white outline-none transition focus:border-cyan-400"
                  />
                </div>

              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Service You&apos;re Interested In
                </label>

                <select
                  required
                  name="service"
                  defaultValue=""
                  className="w-full rounded-lg border border-gray-700 bg-[#101D30] px-4 py-4 text-gray-300 outline-none transition focus:border-cyan-400"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Website Development</option>
                  <option>UI/UX Design</option>
                  <option>Custom Software</option>
                  <option>AI Solutions</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Project Details
                </label>

                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full resize-none rounded-lg border border-gray-700 bg-[#101D30] px-4 py-4 text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-cyan-400 px-8 py-4 font-bold text-[#0B1220] transition hover:bg-cyan-300"
              >
                Send Project Inquiry →
              </button>

            </form>
          </div>
        </div>
      </section>


      {/* Footer */}
<footer className="border-t border-slate-800 bg-[#080E19] px-6 py-10">
  <div className="mx-auto max-w-7xl">
    <div className="flex flex-col justify-between gap-8 md:flex-row">
      <div>
        <h2 className="text-2xl font-bold text-white">
          YOUR <span className="text-cyan-400">BRAND</span>
        </h2>
        <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
          We build your digital presence with modern websites and thoughtful
          digital solutions.
        </p>
      </div>

      <div>
        <h3 className="font-semibold text-white">Quick Links</h3>
        <div className="mt-3 flex flex-col gap-2 text-sm text-slate-400">
          <a href="#home" className="transition hover:text-cyan-400">Home</a>
          <a href="#services" className="transition hover:text-cyan-400">Services</a>
          <a href="#about" className="transition hover:text-cyan-400">About</a>
          <a href="#contact" className="transition hover:text-cyan-400">Contact</a>
        </div>
      </div>
    </div>

    <div className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
      © {new Date().getFullYear()} YOUR BRAND. All rights reserved.
    </div>
  </div>
</footer>

    </main>
  );
}
