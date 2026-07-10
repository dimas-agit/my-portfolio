"use client";
import dynamic from "next/dynamic";
import { useState } from "react";

import Modal from "@/app/components/Modal"
const PdfViewer = dynamic(() => import("@/app/components/PdfViewer"), {
  ssr: false,
});
export default function Certification() {

    const [open,setOpen] = useState(false);
    const [selectedCertificate, setSelectedCertificate] = useState<any>(null);
        const certifications: any = [
        {
            title: 'SQL (Intermediate) Certificate',
            description: 'This certificate demonstrates proficiency in SQL, including writing queries, managing databases, and understanding relational database concepts.',
            image: '/images/certification1.jpeg',
            files: '/images/certification1.jpeg',
            link: '#',
            issuedDate: 'May 2025',
            expiredDate: 'May 2028',
            credentialID: '',
            logo: '/images/hackerrank_logo.jpeg'
        },
        {
            title: 'Belajar Fundamental Android (Dicoding)',
            description: 'Learn the fundamentals of Android development with Kotlin. This course covers the basics of building Android applications, including UI design, data storage, and app lifecycle management.',
            image: '/images/certification2.jpeg',
            files: 'https://drive.google.com/file/d/1BAZLvFv2CExdXgqQXXgwy7pRkp-LVROw/preview',
            link: '#',
            issuedDate: 'Mar 2026',
            expiredDate: 'Mar 2029',
            credentialID: 'NVP7N99GVZR0',
            logo: '/images/dicoding_logo.jpeg'
        },
        {
            title: 'Use APIs to Work with Cloud Storage Skill BadgeLearning Management System',
            description: 'This badge demonstrates the ability to use APIs to interact with cloud storage services, including uploading, downloading, and managing files programmatically.',
            image: '/images/certification3.png',
            files: '/images/certification3.png',

            link: '#',
            issuedDate: 'Jan 2026',
            expiredDate: '',
            credentialID: '',
            logo: '/images/google_logo.jpeg'

        },
        {
            title: 'Implement Cloud Security Fundamentals on Google Cloud Skill Badge',
            description: 'This badge demonstrates knowledge of cloud security fundamentals, including best practices for securing cloud resources, understanding identity and access management, and implementing security controls on Google Cloud Platform.',
            image: '/images/certification4.png',
            files: '/images/certification4.png',
            link: '#',
            issuedDate: 'Jan 2026',
            expiredDate: '',
            credentialID: '',
            logo: '/images/google_logo.jpeg'
        },
        {
            title: 'Belajar Membuat Aplikasi Android untuk Pemula (Dicoding)',
            description: 'Learn how to create Android applications for beginners.',
            image: '/images/certification_dicoding4.png',
            files: 'https://drive.google.com/file/d/1BAZLvFv2CExdXgqQXXgwy7pRkp-LVROw/preview',
            link: '#',
            issuedDate: 'Dec 2025',
            expiredDate: 'Dec 2028',
            credentialID: 'N9ZO21226PG5',
            logo: '/images/dicoding_logo.jpeg'
        },
        {
            title: 'Memulai Pemrograman dengan Kotlin (Dicoding)',
            description: 'Learn the basics of programming with Kotlin, including syntax, data types, and control structures.',
            image: '/images/certification_dicoding3.png',
            files: 'https://drive.google.com/file/d/1QFq6-PduWEFhZVav1xNIwOCfFRLoRfMz/preview',

            link: '#',
            issuedDate: 'Dec 2025',
            expiredDate: 'Dec 2028',
            credentialID: '81P25DKQNPOY',
            logo: '/images/dicoding_logo.jpeg'
        },
        {
            title: 'Belajar Dasar AI (Dicoding)',
            description: 'Learn the fundamentals of artificial intelligence and machine learning.',
            image: '/images/certification_dicoding_1.png',
            files: 'https://drive.google.com/file/d/1zMHKFM2hBSXcUZXet0TA99k7erC8PGxj/preview',
            link: '#',
            issuedDate: 'Dec 2025',
            expiredDate: 'Dec 2028',
            credentialID: 'JMZVVJRY3ZN9',
            logo: '/images/dicoding_logo.jpeg'
        },
        {
            title: 'Belajar Dasar Visualisasi Data (Dicoding)',
            description: 'Learn the fundamentals of data visualization.',
            image: '/images/certification_dicoding2.png',
            files: '/images/certification_dicoding2.png',
            link: '#',
            issuedDate: 'Dec 2025',
            expiredDate: 'Dec 2028',
            credentialID: 'JMZVER95RPN9',
            logo: '/images/dicoding_logo.jpeg'
        }


    ];
    return (
        <section id="works" className="px-6 py-20 sm:px-10 lg:px-20 bg-canvasGray">
            <div className="mx-auto max-w-6xl">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-center mb-12">
                    License & Certification
                </h2>
                <div className="space-y-8">
                    {certifications.map((certification: any, index: number) => (
                        <div className="rounded-lg border border-gray-700 bg-canvasGray p-6 flex flex-col md:flex-row items-center gap-6">
                            <img src={certification.logo} alt={certification.title} className="w-24 h-24 object-contain rounded-md border border-retroPurple/30 bg-white p-2" />
                            <div>
                                <h3 className="text-xl font-semibold text-white">
                                    {certification.title}
                                </h3>
                                <p className="text-gray-400 mt-2">{certification.issuedDate} — {certification.expiredDate}</p>
                                {certification.credentialID && (
                                    <p className="text-retroPurple font-semibold mt-2">Credential ID: {certification.credentialID}</p>
                                )}
                                <p className="text-gray-300 mt-4">
                                    {certification.description}
                                </p>
                                   <p className="text-gray-300 mt-4">
                                    <button onClick={() => {
                                        setSelectedCertificate(certification);
                                        setOpen(true);
                                        
                                        }} className="text-white border-1 rounded-2xl p-2 hover:bg-retroPurple transition-colors flex  gap-2 max-w-50 justify-center items-center cursor-pointer">
                                        View Certificate 
                                        <svg xmlns="http://www.w3.org/2000/svg" id="link-external-small" fill="currentColor" aria-hidden="true" data-supported-dps="16x16" viewBox="0 0 16 16" data-token-id="89" width="16" height="16" className="a4e72a0b b532df19 _751ee3fd fa5073c7 _2cb13027 de9960af"><path d="M15 1v6h-2V4.41L7.41 10 6 8.59 11.59 3H9V1zm-4 10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h2V3H5a3 3 0 0 0-3 3v5a3 3 0 0 0 3 3h5a3 3 0 0 0 3-3V9h-2z"></path></svg>
                                    </button>
                                  
                                
                                
                                </p>

                            </div>

                         
                        </div>
                    ))}
                </div>
                <div className="mt-10 text-center">
                    <a
                        href="https://kurocode.id"
                        className="text-retroPurple hover:text-neonPurple transition-colors"
                    >
                        See more on my linkedin →
                    </a>
                </div>
            </div>
            <Modal isOpen={open} onClose={()=>setOpen(false)} title={selectedCertificate?.title} >
                    {selectedCertificate && (
                        selectedCertificate.files.includes('google') ? (
                            
                                <iframe src={selectedCertificate.files} className="w-full h-[80vh]" title={selectedCertificate.title} />
                        ) : (
                            <img src={selectedCertificate.files} alt={selectedCertificate.title} className="w-full h-auto" />
                        )
                    )
                    }
            </Modal>
        </section>
    )
}