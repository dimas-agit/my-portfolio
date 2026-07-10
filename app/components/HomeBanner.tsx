
export default function HomeBanner() {
    const VIDEO_URL = "/video/banner_vid.mp4";

    return (
        <section id="home" className="relative min-h-screen overflow-hidden">
{/* Video Background */}
         <video className="absolute top-4 left-0 w-full h-full object-cover inset-0 pointer-events-none" autoPlay loop muted playsInline preload='true'>
            <source src={VIDEO_URL} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div className='absolute inset-0 bg-black/60'>
            <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
            <div className="mx-auto max-w-4xl text-center">
                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl animate-glow">
                Fullstack Developer with Enterprise Expertise
                </h1>
                <p className="mt-6 text-lg leading-8 text-gray-300">
                Hi, I'm Dimas Priyandi<br/>
                Software Engineer with 5+ years of experience in enterprise application development specializing in Backend and Full Stack systems. Strong expertise in ASP .NET Core, Java Spring Boot, SQL Server, RESTful APIs, and Azure cloud deployment.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                <a
                    href="#works"
                    className="rounded-md bg-retroPurple px-6 py-3 text-sm font-semibold text-white shadow-retro hover:bg-neonPurple focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-retroPurple transition-colors"
                >
                    View My Work
                </a>
                <a
                    href="mailto:masdidi00@gmail.com"
                    className="text-sm font-semibold leading-6 text-gray-300 hover:text-white transition-colors"
                >
                    Get in Touch <span aria-hidden="true">→</span>
                </a>
                </div>
            </div>
            </div>
          </div>
          
        </section>
    );
}