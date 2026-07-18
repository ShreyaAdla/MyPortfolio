import React, { useState } from 'react';
import { Briefcase, Calendar, MapPin, Award, GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  tags: string[];
  categories: ('backend' | 'cloud' | 'frontend')[];
  bullets: string[];
}

export const Experience: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'backend' | 'cloud' | 'frontend'>('all');
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const experiences: ExperienceItem[] = [
    {
      id: 'capone',
      company: 'Capital One',
      role: 'JAVA Full Stack Developer',
      period: '06/2024 to Current',
      location: 'USA',
      tags: ['Java 17', 'Spring Boot', 'AWS EKS', 'Apache Kafka', 'Angular', 'Oracle', 'Docker', 'Jenkins', 'Splunk', 'OpenShift'],
      categories: ['backend', 'cloud', 'frontend'],
      bullets: [
        'Developed and maintained secure and scalable microservices using Java 11/17 and Spring Boot, handling core banking workflows like mortgage servicing, account status, and payment schedules.',
        'Built and documented RESTful APIs using Spring MVC and Swagger/OpenAPI, enabling seamless integration across internal systems and external vendors.',
        'Implemented event driven architecture using Apache Kafka, ensuring real time processing of financial events such as loan approvals and transaction updates.',
        'Designed efficient SQL queries, stored procedures, and views in Oracle 12c/19c, supporting account data retrieval, mortgage tracking, and customer profile services.',
        'Developed reusable UI components and templates with JSF PrimeFaces and Angular, enhancing frontend consistency and reducing development effort across modules.',
        'Integrated OAuth2 and JWT based security using Spring Security, providing role based access control and securing APIs as per banking compliance norms.',
        'Configured Jenkins CI/CD pipelines for automated builds, test execution, artifact uploads, and deployments across dev, QA, and production environments.',
        'Utilized Docker to containerize services and deployed them on AWS EKS using Helm charts, improving deployment consistency and scalability.',
        'Used Splunk and ELK Stack for real time log aggregation, alerting, and monitoring, allowing proactive identification and resolution of production issues.',
        'Built and consumed RESTful APIs using Spring Boot and JPA, ensuring seamless data access and service integration with backend systems.',
        'Utilized Kafka Streams and Kafka Connect to transform and route streaming data between databases, APIs, and downstream consumers.',
        'Deployed containerized applications on OpenShift (CaaS) and integrated with Google Cloud Platform (GCP) services for cloud native application delivery and scalability.',
        'Wrote robust unit and integration tests using JUnit 5 and Mockito, ensuring 85%+ code coverage and reducing defect leakage into higher environments.',
        'Integrated SonarQube and Jacoco into the Jenkins pipeline to enforce code quality gates, track coverage metrics, and maintain coding standards across all Java microservices.',
        'Led the incremental migration of services from Java 11 to Java 17, leveraging JEP features like sealed classes, pattern matching, and switch expressions while ensuring compatibility with legacy modules via Maven toolchains.',
        'Participated in technical design sessions and architecture discussions to translate business requirements into scalable software solutions.',
        'Performed peer code reviews and incorporated feedback to improve maintainability, coding standards, and application quality.',
        'Developed feature enhancements and resolved production bugs while maintaining high application reliability and performance.',
        'Collaborated with product owners, QA engineers, and cross-functional teams to clarify requirements and deliver sprint objectives.',
        'Created technical documentation for APIs, deployment processes, and application modules to support knowledge sharing across teams.',
        'Executed unit and integration testing using JUnit and Mockito to validate functionality across interconnected system components.',
        'Built and maintained REST interfaces supporting secure data exchange between distributed microservices.',
        'Worked in Linux environments for application deployment, troubleshooting, and production support.'
      ]
    },
    {
      id: 'hyperbrain',
      company: 'Hyper Brain Media',
      role: 'JAVA Full Stack Developer',
      period: '08/2022 to 05/2024',
      location: 'USA',
      tags: ['Java 17', 'Spring Boot', 'React 18', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Redux Toolkit', 'Kafka', 'Spring Security'],
      categories: ['backend', 'frontend', 'cloud'],
      bullets: [
        'Designed and developed end to end web applications using Java 17 (Spring Boot) on the backend and React 18 + TypeScript on the frontend for product inventory, B2B ordering, and promotional workflows.',
        'Built and deployed RESTful microservices using Spring Boot, implementing domain driven design and integrating with marketing, logistics, and vendor systems via APIs.',
        'Developed reusable React components with modern hooks, state management (Redux Toolkit), and dynamic routing to deliver fast and responsive user experiences.',
        'Implemented PostgreSQL backed JPA entities, complex joins, and indexed queries to efficiently support search, reporting, and filtering of SKUs, offers, and retailer data.',
        'Designed and implemented RESTful microservices using Spring Boot with MongoDB as the primary NoSQL database for high volume data ingestion and flexible document modeling.',
        'Integrated JWT based authentication and Spring Security for secure access to admin and user portals, with role based permissions and token expiration handling.',
        'Developed and deployed event driven microservices using Apache Kafka for real time messaging between loosely coupled services across banking and inventory platforms.'
      ]
    },
    {
      id: 'tcs',
      company: 'TATA Consultancy Services',
      role: 'Assistant System Engineer',
      period: '08/2021 to 08/2022',
      location: 'Hyderabad, India',
      tags: ['Angular', 'Spring Boot', 'Kubernetes', 'OpenShift', 'AWS ECS', 'Docker', 'Cypress', 'Jenkins', 'Gradle', 'Maven'],
      categories: ['backend', 'frontend', 'cloud'],
      bullets: [
        'Deployed and managed containerized microservices on OpenShift (CaaS platform), leveraging Kubernetes orchestration for high availability and scalability.',
        'Used Swagger/OpenAPI for documenting and testing APIs, ensuring easy integration with front end teams and third party vendor platforms.',
        'Integrated Angular front end with Spring Boot microservices, ensuring secure API calls using JWT tokens and handling role based access control.',
        'Developed CI/CD pipelines using Jenkins, Docker, and Git for automated testing, image creation, and deployment to AWS ECS/EKS environments.',
        'Performed unit testing (JUnit, Mockito) and end to end testing (Cypress) to ensure consistent application performance across browsers and devices.',
        'Followed Agile Scrum methodology, worked closely with product owners, UX designers, and QA teams, and contributed to sprint planning, demos, and retrospectives.',
        'Implemented feature toggles and environment specific configurations to control feature rollouts, A/B testing, and dynamic behavior across staging and production.',
        'Participated in design reviews and sprint planning sessions, contributing technical ideas and implementation strategies.',
        'Assisted in maintaining Gradle and Maven build configurations while managing application artifacts through CI/CD pipelines.',
        'Collaborated with distributed development teams to improve application performance and system reliability.',
        'Supported deployment and troubleshooting across Windows and Linux development environments.'
      ]
    },
    {
      id: 'vedantu',
      company: 'Vedantu',
      role: 'JAVA Full Stack Developer',
      period: '08/2019 to 05/2021',
      location: 'Bangalore, India',
      tags: ['Java 8/11', 'Spring Boot', 'Spring Batch', 'Apache Spark', 'Hadoop', 'AWS EC2', 'S3', 'ELK Stack', 'Grafana', 'Mockito'],
      categories: ['backend', 'cloud'],
      bullets: [
        'Developed and deployed Spring Boot microservices using Java 8/11, following REST architectural patterns and layered architecture for modularity and maintainability.',
        'Built high throughput Kafka consumers and producers for event driven workflows such as transaction alerts, product updates, and claim notifications.',
        'Designed multi threaded batch jobs using Spring Batch to process large volumes of customer and transaction data with fault tolerance and retry mechanisms.',
        'Ingested, transformed, and analyzed structured/unstructured datasets using Apache Spark on Hadoop HDFS, optimizing ETL performance with partitioning and caching.',
        'Built CI/CD pipelines in Jenkins, integrating Maven, Docker, and Git to automate unit testing, build artifact creation, container packaging, and deployment to lower environments.',
        'Developed API clients and interfaces using Feign, RestTemplate, and WebClient to integrate with external banking APIs, authentication services, and fraud detection platforms.',
        'Performed complex query tuning and created indexed views, triggers, and procedures in Oracle 12c and MongoDB, improving data fetch performance by 40%.',
        'Worked in Eclipse and IntelliJ IDEs to develop, debug, and test Java modules, ensuring efficient developer workflows and streamlined deployments.',
        'Containerized backend services with Docker, configured with custom base images, environment variables, and health checks for consistent dev/prod parity.',
        'Used AWS services such as EC2, S3, and CloudWatch, deploying backend apps and configuring logs/metrics for proactive alerting and scaling.',
        'Wrote and maintained unit and integration tests with JUnit 5, Mockito, and test coverage tools like Jacoco, achieving >90% code coverage in mission critical modules.',
        'Configured centralized logging and monitoring with Logback, ELK stack, and Grafana, enabling real time visibility into service behavior and failure patterns.',
        'Implemented unit testing strategies to increase code coverage and ensured quality compliance by enforcing SonarQube metrics and resolving code smells.'
      ]
    },
    {
      id: 'ecil',
      company: 'Electronics Corporation of India Limited',
      role: 'Embedded Systems Intern',
      period: '05/2019 to 07/2019',
      location: 'Hyderabad, India',
      tags: ['Embedded C', 'Arduino', 'Android BT', 'HC-05', 'Robotics', 'Sensors', 'Servo motors'],
      categories: ['backend'],
      bullets: [
        'Designed and developed a 4-DOF robotic arm using servo motors, enabling precision movement for object handling tasks.',
        'Integrated Arduino microcontroller to control robotic motion based on real time instructions received via mobile interface.',
        'Implemented Android based Bluetooth control using HC-05 module for wireless operation and real time movement commands.',
        'Utilized IR sensors and limit switches to detect object position and prevent overreach or collision during operation.',
        'Developed embedded C code for automation logic, including pick and place sequencing and error handling routines.',
        'Constructed the mechanical frame using lightweight aluminum and 3D-printed joints for optimal torque and load balancing.',
        'Incorporated gear driven movement and servo based gripper to ensure reliable object gripping and release.',
        'Tested robot efficiency across repetitive tasks in a simulated production environment, demonstrating increased throughput.',
        'Optimized power supply management to support multiple servos and control modules, ensuring uninterrupted performance.',
        'Documented system design, circuit schematics, and testing results as part of a comprehensive technical report for academic and industrial review.'
      ]
    }
  ];

  const educations = [
    {
      degree: 'Master of Science in Computer Science',
      institution: 'University of Wisconsin Milwaukee',
      period: '2022 - 2024',
      location: 'Wisconsin, USA',
    },
    {
      degree: 'Bachelors in Electronics and Communication Engineering',
      institution: 'Sreyas Institute of Engineering and Technology (JNTUH)',
      period: '2017 - 2021',
      location: 'Hyderabad, India',
    }
  ];

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredExperiences = experiences.filter(exp => 
    filter === 'all' || exp.categories.includes(filter)
  );

  return (
    <section id="experience" className="experience-section">
      <div className="section-header">
        <h2 className="section-title">Professional Experience</h2>
        <p className="section-description">
          Detailed history of positions held, core stacks deployed, and cloud systems engineered.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="experience-filters">
        <button 
          onClick={() => setFilter('all')} 
          className={`filter-btn ${filter === 'all' ? 'filter-btn-active' : ''}`}
        >
          All Tech Stack
        </button>
        <button 
          onClick={() => setFilter('backend')} 
          className={`filter-btn ${filter === 'backend' ? 'filter-btn-active' : ''}`}
        >
          Backend & APIs
        </button>
        <button 
          onClick={() => setFilter('cloud')} 
          className={`filter-btn ${filter === 'cloud' ? 'filter-btn-active' : ''}`}
        >
          Cloud Infrastructure
        </button>
        <button 
          onClick={() => setFilter('frontend')} 
          className={`filter-btn ${filter === 'frontend' ? 'filter-btn-active' : ''}`}
        >
          Frontend Interfaces
        </button>
      </div>

      <div className="experience-timeline">
        {filteredExperiences.map((exp) => {
          const isExpanded = !!expandedItems[exp.id];
          // Show top 4 bullet points by default
          const visibleBullets = isExpanded ? exp.bullets : exp.bullets.slice(0, 4);
          const hasMore = exp.bullets.length > 4;

          return (
            <div key={exp.id} className="timeline-item animate-on-scroll">
              <div className="timeline-dot">
                <Briefcase size={16} />
              </div>
              
              <div className="timeline-card glass-panel">
                <div className="timeline-card-header">
                  <div>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <h4 className="timeline-company">{exp.company}</h4>
                  </div>
                  <div className="timeline-meta">
                    <div className="timeline-meta-item">
                      <Calendar size={14} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="timeline-meta-item">
                      <MapPin size={14} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <ul className="timeline-bullets">
                  {visibleBullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>

                {hasMore && (
                  <button 
                    onClick={() => toggleExpand(exp.id)} 
                    className="btn-timeline-toggle"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp size={14} /> <span>Collapse Achievements</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown size={14} /> <span>Show All {exp.bullets.length} Achievements</span>
                      </>
                    )}
                  </button>
                )}

                <div className="timeline-tags">
                  {exp.tags.map((tag, idx) => (
                    <span key={idx} className="tech-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Education Section */}
      <div className="education-division">
        <div className="sub-header">
          <GraduationCap size={24} className="sub-header-icon" />
          <h3 className="sub-title">Education Background</h3>
        </div>
        
        <div className="education-grid">
          {educations.map((edu, index) => (
            <div key={index} className="education-card glass-panel">
              <div className="education-card-glow" />
              <div className="education-header">
                <Award size={18} className="edu-icon" />
                <span className="education-period">{edu.period}</span>
              </div>
              <h4 className="education-degree">{edu.degree}</h4>
              <p className="education-institution">{edu.institution}</p>
              <p className="education-location">{edu.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
