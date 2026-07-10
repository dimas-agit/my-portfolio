export default function Projects() {
    const projects:any = [
        {
            title: 'Recruitment Management System',
            description: 'Enterprise HR system with approval workflows and SAP integration.',
            image: '/images/rms.png',
            client: 'Toyota Astra Motor',
            stack: 'ASP .NET Core,ASP .NET Framwork Web MVC, JavaScript,Kendo UI, SQL Server, Azure,Docker',
            link: '#'
        },
        {
            title: 'Organization Management System',
            description: 'Manage organizational structure, employee data, and reporting.',
            image: '/images/oms.jpg',
            client: 'Toyota Astra Motor',
            stack: 'ASP .NET Core,ASP .NET Framwork Web MVC, JavaScript,Kendo UI, SQL Server, Azure,Docker',
            link: '#'
        },
        {
            title: 'Learning Management System',
            description: 'Training scheduling, content management, and KPI tracking.',
            image: '/images/lms.png',
            client: 'Toyota Astra Motor',
            stack: 'ASP .NET Core,ASP .NET Framwork Web MVC, JavaScript,Kendo UI, SQL Server, Azure,Docker',
            link: '#'
        },
        {
            title: 'Ticketing Management System',
            description: 'Manage ticketing workflows and support requests.',
            image: '/images/tms.jpg',
            client: 'PT Astra Graphia Information Technology',
            stack: 'ASP .NET Core,ASP .NET Framwork Web MVC, JavaScript,Kendo UI, SQL Server, Azure,Docker',
            link: '#'
        },
         {
            title: 'Vendor Management System',
            description: 'Manage vendor data, contracts, and performance metrics.',
            image: '/images/vms.jpg',
            client: 'Toyota Astra Motor',
            stack: 'ASP .NET Core,ASP .NET Framwork Web MVC, JavaScript,Kendo UI, SQL Server, Azure,Docker',
            link: '#'
        },
        {
            title: 'One Platform API',
            description: 'Enterprise platform for managing multiple business processes in web and mobile applications.',
            image: '/images/karsa.png',
             stack: 'ASP .NET Core,ASP .NET Framework Web, Hangfire SQL Server, Azure,Docker',
            client: 'Toyota Astra Motor',
            link: '#'
        },
        {
            title: 'OCBC API INTEGRATION',
            description: 'Integration with OCBC API for insurance and banking services.',
            image: '/images/ocbc.jpg',
            client: 'PT. FWD Life Indonesia',
            stack: 'Java,Spring Boot,SQL Server,Mongo DB, Azure,Docker',
            link: '#'
        },
        {
            title: 'AWPL Service',
            description: 'Restful api for managing and streaming files for insurance.',
            image: "/images/awpl.jpg",
            client: 'PT. FWD Life Indonesia',
            stack: 'Java,Spring Boot,SQL Server,Mongo DB, Azure,Docker',
            link: '#'
        },
        {
            title: 'Middleware CRM',
            description: 'Create job scheduler for automating send email data processing and integration between CRM and other systems in insurance.',
            image: "/images/crm.jpg",
            client: 'PT. FWD Life Indonesia',
            stack: 'Java,Spring Boot,SQL Server,Mongo DB, Azure,Docker',
            link: '#'
        },
        {
            title: 'Sales Portal Agency',
            description: 'Insurance transaction processing with bank integrations.',
            image: null,
            client: 'PT. FWD Life Indonesia',
            stack: 'Java,Spring Boot,SQL Server,Mongo DB, Azure,Docker',
            link: '#'
        },
          {
            title: 'Gift HR System',
            description: 'Manage employee gifts and rewards for corporate events.',
            image: null,
            client: 'PT.Trakindo Utama',
            stack: 'ASP .NET Core,ASP .NET Framwork Web MVC, JavaScript,Devextreme UI,Angular, SQL Server, Azure,Docker',
            link: '#'
        },
         {
            title: 'Branch Employee CRM',
            description: 'manage branch employee data and customer relationship management for trakindo branch employees.',
            image: null,
            client: 'PT.Trakindo Utama',
            stack: 'ASP .NET Core,ASP .NET Framwork Web MVC, JavaScript,Devextreme UI,Angular, SQL Server, Azure,Docker',
            link: '#'
        },
        
    ];
    return (
<section id="works" className="px-6 py-20 sm:px-10 lg:px-20 bg-canvasGray">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-center mb-12">
              Projects
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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
                        <strong>Client:</strong> {project.client}
                    </p>
                    <p className="mt-1 text-gray-300">
                        <strong>Stack:</strong> {project.stack}
                    </p>
                    
                  </a>
                ))

              }
              
            </div>
            <div className="mt-10 text-center">
              <a
                href="https://kurocode.id"
                className="text-retroPurple hover:text-neonPurple transition-colors"
              >
                See more on my portfolio →
              </a>
            </div>
          </div>
        </section>
    )
}