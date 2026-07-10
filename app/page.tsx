import HomeBanner from '@/app/components/HomeBanner'
import Navigation from '@/app/components/Navigation'
import Projects from '@/app/components/Projects'
import SocialLinks from '@/app/components/SocialLinks'
import Portfolio from './components/Portfolio';
import Certification from './components/Certification';

export default function Home() {
  return (
    <div className="min-h-screen bg-canvasDark text-white font-canvas">
      <Navigation />
      <main className="relative pt-16">
        {/* Hero Section */}
        <HomeBanner/>

        {/* Works Section */}
        <Projects/>

        <Portfolio/>
        {/* Experience Section */}
        <section className="px-6 py-20 sm:px-10 lg:px-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-center mb-12">
              Experience
            </h2>
            <div className="space-y-8">
              <div className="rounded-lg border border-gray-700 bg-canvasGray p-6 flex flex-col md:flex-row items-center gap-6">
                <img src="/images/pt_astra_graphia_information_technology_logo.jpeg" alt="PT Astra Graphia" className="w-24 h-24 object-contain rounded-md border border-retroPurple/30 bg-white p-2" />
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Backend / Full Stack Developer — PT Astra Graphia Information Technology
                  </h3>
                  <p className="text-gray-400 mt-2">Oct 2023 — Present | Jakarta Utara</p>
                  <p className="text-gray-300 mt-4">
                    Developed enterprise HR systems using ASP .NET Core and SQL Server. Designed approval workflows, RESTful APIs, and deployed to Azure.
                  </p>
                </div>
              </div>
              <div className="rounded-lg border border-gray-700 bg-canvasGray p-6 flex flex-col md:flex-row items-center gap-6">
                <img src="/images/pt_iforce_consulting_indonesia_logo.jpeg" alt="PT IForce Consulting" className="w-24 h-24 object-contain rounded-md border border-retroPurple/30 bg-white p-2" />
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    System Developer — PT IForce Consulting Indonesia
                  </h3>
                  <p className="text-gray-400 mt-2">Oct 2019 — Sep 2023</p>
                  <p className="text-gray-300 mt-4">
                    Built full web applications with AngularJS and Java Spring Boot. Integrated with banks and used microservices architecture.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CV Images Section */}
        <section className="px-6 py-20 sm:px-10 lg:px-20 bg-canvasGray">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-center mb-12">
              CV Review
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Profile Image */}
              <div className="flex justify-center">
                <img
                  src="/images/Dimas.jpg"
                  alt="Dimas Priyandi CV Photo"
                  className="w-64 h-64 object-cover rounded-md border-2 border-retroPurple shadow-neon bg-canvasGray"
                  loading="lazy"
                />
              </div>
              {/* PDF Embed */}
              <div className="flex justify-center">
                <iframe
                  src="https://drive.google.com/file/d/15VpQ_snJNuYpJbB8IS6lCzdhw2xvDW-n/preview"
                  className="w-full h-96 border border-gray-700 rounded-lg"
                  title="CV Preview"
                ></iframe>
              </div>
            </div>
            <div className="mt-8 text-center">
              <a
                href="/cv/Dimas_Priyandi_Resume.pdf"
                download
                className="rounded-md bg-retroPurple px-6 py-3 text-sm font-semibold text-white shadow-retro hover:bg-neonPurple transition-colors"
              >
                Download CV
              </a>
            </div>
          </div>
        </section>

        <Certification/>
        {/* FAQ Section */}
        <section className="px-6 py-20 sm:px-10 lg:px-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-center mb-12">
              FAQ
            </h2>
            <div className="space-y-6">
              <div className="rounded-lg border border-gray-700 bg-canvasGray p-6">
                <h3 className="text-lg font-semibold text-white">What services do you offer?</h3>
                <p className="text-gray-300 mt-2">
                  Fullstack development, backend systems, API development, cloud deployment, and enterprise application maintenance.
                </p>
              </div>
              <div className="rounded-lg border border-gray-700 bg-canvasGray p-6">
                <h3 className="text-lg font-semibold text-white">Can you teach me how to code?</h3>
                <p className="text-gray-300 mt-2">
                  While I focus on professional development, I can provide guidance and mentorship for aspiring developers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer id="contact" className="px-6 py-10 sm:px-10 lg:px-20 border-t border-gray-700">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-gray-400 mb-6">© 2026, Dimas Priyandi - All rights reserved.</p>
            <div className="mb-6">
              <SocialLinks />
            </div>
            <p className="text-sm text-gray-500">Built with Next.js & Tailwind CSS • Deployed on Vercel</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
