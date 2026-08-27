export default function Portfolio() {

    const projects:any = [
        {
            title: 'Samoedra Daycare Website',
            description: 'Website for Samoedra Daycare, showcasing their services and programs.',
            image: '/images/samoedra_logo.png',
            stack: 'Laravel PHP, MySQL, JavaScript, HTML, CSS',
            link: 'https://rumahsamoedra.com'
        },
        {
            title:'Samoedra Daily Task',
            description: 'Daily task management system for Samoedra Daycare staff.',
            image: '/images/samoedra_logo.png',
            stack: 'Next JS, React, Tailwind CSS, Node.js, MongoDB',
            link: 'https://samoedra-daily-task.vercel.app'
        },
        {
            title :"Project Tracker & Team Project",
            description:"Tracking project & manage task easy for us",
            stack:"Next JS, React, Tailwind CSS,MongoDB",
            link:"https://teamproject-flame.vercel.app"
        }
    ];

    return (
        <div className="min-h-screen bg-canvasDark text-white font-canvas">
            <section className="px-6 py-20 sm:px-10 lg:px-20">
                <div className="mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-center mb-12">
                        Portfolio   
                    </h2>
                    <p className="text-lg leading-8 text-gray-300 text-center">
                        Welcome to my portfolio! Here, you'll find a showcase of my work as a Fullstack Developer with expertise in enterprise application development. I specialize in Backend and Full Stack systems, with strong skills in ASP .NET Core, Java Spring Boot, SQL Server, RESTful APIs, and Azure cloud deployment. Explore my projects to see how I bring innovative solutions to life.
                    </p>
                </div>
                <div className="mx-auto max-w-6xl mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {
                        projects.map((project:any, index:number) => (
                            <a
                                key={index}
                                href={project.link}
                                className="group relative overflow-hidden rounded-lg border border-gray-700 bg-canvasDark hover:bg-purple-800  p-6 shadow-lg hover:shadow-retro transition-shadow
                                "
                                >
                                {project.image && (
                                    <img src={project.image} alt={project.title} className="w-full h-32 object-cover rounded-md mb-4 border border-retroPurple/30" />
                                )}
                                <h3 className="text-xl font-semibold text-white group-hover:text-neonPurple transition-colors">
                                    {project.title}
                                </h3>
                                <p className="mt-2 text-gray-400">
                                    {project.description}
                                </p>
                                <p className="mt-2 text-gray-300">
                                    <strong>Stack:</strong> {project.stack}
                                </p>
                            </a>
                        ))
                    }
                </div>
            </section>
            <section className="px-6 py-20 sm:px-10 lg:px-20 bg-canvasGray">
                <div className="mx-auto max-w-4xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-6">
                        More Projects
                    </h2>
                    <p className="text-lg leading-8 text-gray-300 mb-6">
                        For a more comprehensive view of my work, please visit my portfolio website. There, you'll find additional projects that demonstrate my skills and experience in developing enterprise applications and full-stack solutions.
                    </p>
                    <a
                        href="https://kurocode.id"
                        className="rounded-md bg-retroPurple px-6 py-3 text-sm font-semibold text-white shadow-retro hover:bg-neonPurple transition-colors"
                    >
                        Visit My Portfolio
                    </a>
                </div>
            </section>
        </div>
    );
}
