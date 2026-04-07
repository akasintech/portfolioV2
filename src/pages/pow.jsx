import { useEffect, useState } from "react"
import { motion } from 'framer-motion'
import { TbLink } from "react-icons/tb"

export default function Projects() {
    const [data, setData] = useState([])
    const [readMore, setReadMore] = useState({})
    useEffect(() => {
        async function allpow() {
            const response = await fetch("https://api.github.com/users/akasintech/starred", {
                headers: {
                    Authorization: `${import.meta.env.GITHUB_TOKEN}`,
                },
            });

            const data = await response.json();
            setData(data)
        }
        allpow()
    }, [])


    const projects = [
        {
            img: '/projects/first stove.png',
            title: 'Stove',
            link: 'https://stove.netlify.app',
            description: 'Stove is a web application with the core purpose of delivering gasoline productions including refilling cylinders and providing a platform for users to book refills, track their orders, and manage their accounts. The application is designed to streamline the process of obtaining gasoline products, making it convenient and efficient for users to access the services they need.',
            technologies: ['React', 'TailwindCSS', 'Firebase']
        },
        {
            img: '/projects/second stove.png',
            title: 'Stove V2',
            link: 'https://nstve.netlify.app/home',
            description: 'Stove decided to expand beyond just gasoline products and offered more services like Fuel, Gas Refill, Waste Disposal, Cargo, Logistics, Bill Payment, Flight Booking and more',
            technologies: ['Nextjs', 'TailwindCSS', 'Firebase']
        },
        {
            img: '/projects/last stove.png',
            title: 'Stove V3',
            link: 'https://stove.com.ng',
            description: 'Same services with the V2 different UI',
            technologies: ['NextJs', 'TailwindCSS']
        },
        {
            img: '/projects/webdeves-sms-lms.png',
            title: 'Webdeves SMS and LMS platform',
            link: 'https://webdeves-portal.vercel.app/',
            description: 'LMS and SMS for webdeves academy to help both their online and physical students and kept track of their progress',
            technologies: ['Nextjs', 'TailwindCSS', 'Firebase']
        },

    ]

    let combinedProjects = [...(projects || []), ...(data || [])];
    return (
        <section className="padding">
            <h1 className="text-4xl font-semibold mb-10 text-center" style={{ padding: '80px 0' }}>Proof of Work</h1>
            <div className="grid gap-8" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr)', marginBottom: '50px' }}>

                {
                    combinedProjects.map((project, index) => {
                        return (
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                                className="space-y-7 flex flex-col gap-4" key={index}>
                                <div className="blue-glow overflow-hidden w-full" onClick={() => open(project.img)}>
                                    <img src={`${project.img || `https://opengraph.githubassets.com/1/akasintech/${project.name}`}`} width='100%' className=" object-cover w-full" />
                                </div>
                                <div style={{ paddingLeft: '8px' }} className="flex flex-col gap-2">
                                    <div className="flex gap-2 items-center">
                                        <p className="text-lg font-medium">{project.title || project.name}</p>
                                        <a href={project.link || project.html_url} className="text-xl text-primary text-shadow-primary"><TbLink /></a>
                                    </div>
                                    <p className="opacity-80 text-sm">
                                        <span className={`opacity-80 text-sm ${readMore[index] ? '' : 'line-clamp-2'}`}>
                                            {project.description}
                                        </span>

                                        <span
                                            className="text-primary text-xs cursor-pointer"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setReadMore(prev => ({
                                                    ...prev,
                                                    [index]: !prev[index]
                                                }));
                                            }}
                                        >
                                            {readMore[index] ? '   See Less' : '   See More'}
                                        </span>
                                    </p>
                                    <div className='flex gap-2 items-center w-full text-xs opacity-40 *:flex *:gap-1 *:items-center'>
                                        {project.technologies ? project.technologies.map((tech, idx) => (
                                            <span key={idx} className=''>{tech}</span>
                                        )) : project.language}

                                    </div>
                                </div>
                            </motion.div>
                        )
                    })
                }
            </div>
            <div>
            </div>
        </section>
    )
}