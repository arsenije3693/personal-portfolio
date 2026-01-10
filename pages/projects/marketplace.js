import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Cursor from "../../components/Cursor";
import Button from "../../components/Button";
import { useTheme } from "next-themes";
import data from "../../data/portfolio.json";

const MarketplaceProject = () => {
  const router = useRouter();
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const projectData = {
    title: "Research Scholar Marketplace (UROP-style Platform)",
    description: "A platform that connects students with faculty research opportunities, allowing users to browse postings, view details, and manage interest/applications.",
    techStack: [
      "React.js",
      "Node.js",
      "PostgreSQL",
      "Express.js",
      "JWT Authentication",
      "Stripe API",
      "AWS S3",
      "Tailwind CSS"
    ],
    features: [
      "Student browsing and searching of research opportunities",
      "Faculty/project posting workflow (create/update/remove opportunities)",
      "Project detail pages with structured info (requirements, timeline, skills)",
      "User actions like saving, expressing interest, or applying (depending on implementation)",
      "Database-backed data model and validation"
    ],
    screenshots: [
      "/projects/marketplace/homepage.png",
      "/projects/marketplace/product-detail.png",
      "/projects/marketplace/cart.png",
      "/projects/marketplace/dashboard.png"
    ]
  };

  return (
    <>
      {data.showCursor && <Cursor />}
      <Head>
        <title>Research Scholar Marketplace - {data.name}</title>
        <meta name="description" content="Detailed view of the Research Scholar Marketplace project by Arsenije Brajovic" />
      </Head>

      <div className={`container mx-auto mb-10 ${data.showCursor && "cursor-none"}`}>
        <Header isBlog />
        
        {mounted && (
          <div className="mt-10 w-full flex flex-col items-center">
            <div className={`w-full ${
              mounted && theme === "dark" ? "bg-slate-800" : "bg-gray-50"
            } max-w-6xl p-10 mob:p-5 desktop:p-20 rounded-lg shadow-sm`}>
              
              {/* Back Button */}
              <Button onClick={() => router.push("/")} className="mb-8">
                ← Back to Portfolio
              </Button>

              {/* Project Header */}
              <div className="mb-10">
                <h1 className="text-4xl font-bold mb-4">{projectData.title}</h1>
                <p className="text-xl opacity-75 leading-relaxed">
                  {projectData.description}
                </p>
              </div>

              {/* Tech Stack */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4">Tech Stack</h2>
                <div className="flex flex-wrap gap-3">
                  {projectData.techStack.map((tech, index) => (
                    <span
                      key={index}
                      className={`px-4 py-2 rounded-lg text-sm font-medium ${
                        theme === "dark" 
                          ? "bg-slate-700 text-white" 
                          : "bg-gray-200 text-gray-800"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4">Key Features</h2>
                <ul className="space-y-3">
                  {projectData.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-blue-500 mr-3 mt-1">•</span>
                      <span className="text-lg opacity-75">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Screenshots Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-6">Screenshots</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {projectData.screenshots.map((screenshot, index) => (
                    <div key={index} className="rounded-lg overflow-hidden shadow-lg">
                      <img
                        src={screenshot}
                        alt={`Marketplace screenshot ${index + 1}`}
                        className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.src = "https://via.placeholder.com/600x400/e2e8f0/64748b?text=Screenshot+Coming+Soon";
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Status */}
              <div className="border-t pt-8 mt-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Project Status</h3>
                    <p className="opacity-75">In Development - Core features implemented</p>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <Button onClick={() => router.push("/")} type="primary">
                      View More Projects
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <Footer />
      </div>
    </>
  );
};

export default MarketplaceProject;