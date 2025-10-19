import React from 'react';
import * as simpleIcons from 'simple-icons';
import './TechnologyStack.css';

const TechnologyStack = () => {
  const techCategories = [
    {
      category: "Frontend",
      technologies: [
        { name: "React.js", icon: "react" }, 
        { name: "Next.js", icon: "nextdotjs" }, 
        { name: "Tailwind CSS", icon: "tailwindcss" },
        { name: "JavaScript (ES6+)", icon: "javascript" }, 
        { name: "TypeScript", icon: "typescript" }, 
        { name: "HTML5", icon: "html5" }, 
        { name: "CSS3", icon: "css" }
      ]
    },
    {
      category: "Backend",
      technologies: [
        { name: "Node.js", icon: "nodedotjs" }, 
        { name: "Express.js", icon: "express" }, 
        { name: "PHP", icon: "php" }, 
        { name: "Laravel", icon: "laravel" }
      ]
    },
    {
      category: "Database & Storage",
      technologies: [
        { name: "MongoDB", icon: "mongodb" }, 
        { name: "MySQL", icon: "mysql" }, 
        { name: "Firebase", icon: "firebase" }, 
        { name: "PostgreSQL", icon: "postgresql" }
      ]
    },
    {
      category: "Mobile Development",
      technologies: [
        { name: "React Native", icon: "react" }, 
        { name: "Flutter", icon: "flutter" }, 
        { name: "Android Studio", icon: "androidstudio" }
      ]
    },
    {
      category: "Cloud & DevOps",
      technologies: [
        { name: "Firebase", icon: "firebase" }, 
        { name: "AWS", icon: "amazonaws" }, 
        { name: "Vercel", icon: "vercel" }, 
        { name: "Netlify", icon: "netlify" },
        { name: "Render", icon: "render" }, 
        { name: "Railway", icon: "railway" }, 
        { name: "GitHub Actions", icon: "githubactions" }
      ]
    },
    {
      category: "APIs & Integrations",
      technologies: [
        { name: "REST API", icon: "fastapi" }, 
        { name: "GraphQL", icon: "graphql" }, 
        { name: "JSON", icon: "json" },
        { name: "AJAX", icon: "jquery" }, 
        { name: "OAuth2", icon: "google" }, 
        { name: "Firebase Auth", icon: "firebase" }
      ]
    },
    {
      category: "Design & Prototyping",
      technologies: [
        { name: "Figma", icon: "figma" }, 
        { name: "Adobe XD", icon: "ps" }, 
        { name: "Framer", icon: "framer" }, 
        { name: "Canva", icon: "canva" }
      ]
    },
    {
      category: "Tools & Version Control",
      technologies: [
        { name: "Git", icon: "git" }, 
        { name: "GitHub", icon: "github" }, 
        { name: "Postman", icon: "postman" }, 
        { name: "Docker", icon: "docker" }
      ]
    }
  ];

  const getIconSvg = (iconName) => {
    try {
      // Log the search for debugging
      console.log(`Searching for icon: ${iconName}`);
      
      // Handle special cases or aliases
      const iconAliases = {
        'amazonaws': 'aws',
        'css3': 'css3',
        'adobexd': 'adobexd',
        'oauth': 'oauth',
        'warp': 'warp',
        'nextjs': 'nextdotjs',
        'nodejs': 'nodedotjs',
        'githubactions': 'githubactions',
        'visualstudiocode': 'visualstudiocode'
      };
      
      const normalizedIconName = iconAliases[iconName] || iconName;
      console.log(`Normalized icon name: ${normalizedIconName}`);
      
      // Try to find the icon by slug (exact match)
      let iconKey = Object.keys(simpleIcons).find(key => 
        simpleIcons[key].slug === normalizedIconName.toLowerCase()
      );
      
      // If not found, try with the original name
      if (!iconKey) {
        iconKey = Object.keys(simpleIcons).find(key => 
          simpleIcons[key].slug === iconName.toLowerCase()
        );
      }
      
      // If still not found, try alternative search methods
      if (!iconKey) {
        iconKey = Object.keys(simpleIcons).find(key => 
          key.toLowerCase().includes(normalizedIconName.toLowerCase()) ||
          (simpleIcons[key].title && simpleIcons[key].title.toLowerCase().includes(normalizedIconName.toLowerCase()))
        );
      }
      
      if (iconKey) {
        const icon = simpleIcons[iconKey];
        console.log(`Found icon: ${iconKey}`, icon);
        return {
          svg: icon.svg,
          hex: icon.hex
        };
      } else {
        console.log(`Icon not found for: ${iconName}`);
        return null;
      }
    } catch (error) {
      console.error(`Error retrieving icon ${iconName}:`, error);
      return null;
    }
  };

  return (
    <section className="tech-stack-section" id="tech-stack">
      <div className="tech-stack-container">
        <div className="tech-stack-header">
          <h2 className="section-title">Our Technology Stack</h2>
          <p className="section-subtitle">
            We use modern and reliable technologies to build scalable, secure, and high-performance digital products.
          </p>
        </div>
        
        <div className="tech-categories">
          {techCategories.map((category, index) => (
            <div key={index} className="tech-category">
              <h3 className="category-title">{category.category}</h3>
              <div className="tech-grid">
                {category.technologies.map((tech, techIndex) => {
                  const iconData = getIconSvg(tech.icon);
                  
                  // Debugging: log missing icons
                  if (!iconData) {
                    console.log(`Icon not found for: ${tech.name} (${tech.icon})`);
                  }
                  
                  return (
                    <div key={techIndex} className="tech-item">
                      <div className="tech-icon">
                        {iconData ? (
                          <div 
                            className="tech-logo"
                            dangerouslySetInnerHTML={{ __html: iconData.svg }}
                            title={tech.name}
                          />
                        ) : (
                          <div className="icon-placeholder">
                            <span className="tech-initial">{tech.name.charAt(0)}</span>
                          </div>
                        )}
                      </div>
                      <span className="tech-name">{tech.name}</span>
                    </div>
                  );
                })}
              </div>
              {index < techCategories.length - 1 && <div className="divider"></div>}
            </div>
          ))}
        </div>
        
        <div className="tech-stack-footer">
          <p className="tagline">
            Tripod Developers combines innovation with proven technologies to craft exceptional digital experiences.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TechnologyStack;