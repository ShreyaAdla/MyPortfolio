import React, { useState } from 'react';
import { Code, Layers, ShieldCheck, X } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  desc: string;
  architecture: string;
  tech: string[];
  metrics: string[];
  codeSnippet: string;
  snippetLanguage: string;
}

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: 'Event-Driven Banking Microservice Cluster',
      category: 'Backend & DevOps',
      desc: 'High-performance containerized banking transaction system utilizing Spring Boot, Kafka, and Kubernetes (EKS).',
      architecture: 'Distributed Microservices Architecture (Spring Boot & EKS)',
      tech: ['Java 17', 'Spring Boot', 'Apache Kafka', 'AWS EKS', 'Docker', 'Kubernetes', 'ELK Stack'],
      metrics: [
        '99.9% uptime achieved using multi-AZ replica deployment on Kubernetes EKS cluster',
        'Optimized Kafka partitioning to process 5,000+ transaction events per second',
        'Implemented Circuit Breaker patterns with Resilience4j to prevent cascading server failures'
      ],
      codeSnippet: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: payment-processing-deployment
  namespace: banking-prod
spec:
  replicas: 3
  selector:
    matchLabels:
      app: payment-processor
  template:
    metadata:
      labels:
        app: payment-processor
    spec:
      containers:
      - name: payment-api
        image: shreyaadla/payment-processor:v2.1.0
        ports:
        - containerPort: 8080
        resources:
          limits:
            cpu: "1"
            memory: 1024Mi
          requests:
            cpu: 500m
            memory: 512Mi
        livenessProbe:
          httpGet:
            path: /actuator/health/liveness
            port: 8080
          initialDelaySeconds: 30
          periodSeconds: 10`,
      snippetLanguage: 'yaml'
    },
    {
      title: 'B2B Inventory & Operations Console',
      category: 'Full-Stack Development',
      desc: 'Interactive enterprise console managing real-time stock counts, ordering flows, and vendor relations.',
      architecture: 'React + TypeScript SPA communicating with Spring Boot REST API and PostgreSQL database',
      tech: ['React 18', 'TypeScript', 'Redux Toolkit', 'Spring Boot', 'PostgreSQL', 'JPA Hibernate'],
      metrics: [
        'Redux Toolkit centralized state reduces API query volume by 35%',
        'Designed database index triggers in Postgres improving complex data fetches by 40%',
        'Integrated JWT & role-based Spring Security protocols protecting access to admin panels'
      ],
      codeSnippet: `// React Redux Toolkit Slice for Inventory State
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchInventory = createAsyncThunk('inventory/fetchAll', async () => {
  const response = await axios.get('/api/v1/inventory', {
    headers: { Authorization: \`Bearer \${localStorage.getItem('token')}\` }
  });
  return response.data;
});

const inventorySlice = createSlice({
  name: 'inventory',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInventory.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchInventory.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      });
  }
});
export default inventorySlice.reducer;`,
      snippetLanguage: 'typescript'
    },
    {
      title: 'Big Data ETL Pipeline & Batch Process',
      category: 'Data Engineering',
      desc: 'Distributed data aggregation system designed to clean, transform, and load e-learning data sets.',
      architecture: 'Apache Spark pipeline on Hadoop HDFS cluster managed via Spring Batch schedulers',
      tech: ['Apache Spark', 'Hadoop HDFS', 'Spring Batch', 'Spring Boot', 'Oracle 12c', 'Grafana'],
      metrics: [
        'Ingested and processed 10M+ customer engagement events daily',
        'Implemented partitioned caching in Spark reducing query latency metrics by 40%',
        'Centralized logging using Logback, forwarding traces directly to Grafana alerts dashboard'
      ],
      codeSnippet: `@Configuration
@EnableBatchProcessing
public class SparkEtlBatchConfig {
    @Autowired
    private JobBuilderFactory jobBuilderFactory;
    @Autowired
    private StepBuilderFactory stepBuilderFactory;

    @Bean
    public Job sparkEtlJob() {
        return jobBuilderFactory.get("sparkEtlJob")
            .start(sparkEtlStep())
            .build();
    }

    @Bean
    public Step sparkEtlStep() {
        return stepBuilderFactory.get("sparkEtlStep")
            .tasklet((contribution, chunkContext) -> {
                SparkSession spark = SparkSession.builder()
                    .appName("E-Learning-Metrics-ETL")
                    .master("spark://spark-master:7077")
                    .getOrCreate();
                // Execute Spark Transformation tasks
                return RepeatStatus.FINISHED;
            }).build();
    }
}`,
      snippetLanguage: 'java'
    },
    {
      title: '4-DOF Bluetooth Automated Robotic Arm',
      category: 'Embedded Systems',
      desc: 'Hardware manipulator arm integrating Arduino logic, Bluetooth control, and collision limits.',
      architecture: 'Arduino Microcontroller C/C++ firmware receiving Android BT commands',
      tech: ['Embedded C', 'Arduino IDE', 'Android BT (HC-05)', 'Servo Motors', 'Infrared Sensors'],
      metrics: [
        'Engineered responsive Bluetooth communication layer with less than 20ms instruction delay',
        'Integrated IR collision limit feedback, preventing motor over-torque mechanical damage',
        'Calibrated voltage power distribution sustaining 4 high-torque servos concurrently'
      ],
      codeSnippet: `// Arduino servo calibration with bluetooth control
#include <Servo.h>

Servo baseServo;
Servo elbowServo;
char incomingCommand;

void setup() {
  Serial.begin(9600); // Bluetooth default baud
  baseServo.attach(9);
  elbowServo.attach(10);
  baseServo.write(90);  // Center point
  elbowServo.write(90); // Center point
}

void loop() {
  if (Serial.available() > 0) {
    incomingCommand = Serial.read();
    if (incomingCommand == 'L') { // Turn left
      baseServo.write(baseServo.read() - 5);
    } else if (incomingCommand == 'R') { // Turn right
      baseServo.write(baseServo.read() + 5);
    }
    delay(15);
  }
}`,
      snippetLanguage: 'cpp'
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="section-header">
        <h2 className="section-title">Technical Portfolios</h2>
        <p className="section-description">
          Architectural breakdowns of enterprise systems developed for microservices, full-stack, and big data domains.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((proj, idx) => (
          <div key={idx} className="project-card glass-panel glass-panel-hover">
            <div className="project-card-header">
              <span className="project-category">{proj.category}</span>
              <Layers size={18} className="project-header-icon" />
            </div>
            
            <h3 className="project-title">{proj.title}</h3>
            <p className="project-desc">{proj.desc}</p>
            
            <div className="project-spec-title">
              <ShieldCheck size={14} style={{ marginRight: '6px' }} />
              <span>Core Architecture:</span>
            </div>
            <p className="project-architecture">{proj.architecture}</p>

            <div className="project-tags">
              {proj.tech.map((t, index) => (
                <span key={index} className="project-tag">{t}</span>
              ))}
            </div>

            <button 
              onClick={() => setSelectedProject(proj)} 
              className="btn btn-card-action"
            >
              <Code size={14} style={{ marginRight: '6px' }} />
              View Technical Spec
            </button>
          </div>
        ))}
      </div>

      {/* Code Snippet Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-category">{selectedProject.category}</span>
                <h3 className="modal-title">{selectedProject.title}</h3>
              </div>
              <button className="modal-close" onClick={() => setSelectedProject(null)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="modal-body">
              <div className="modal-bullets-title">Key Engineering Achievements:</div>
              <ul className="modal-bullets">
                {selectedProject.metrics.map((metric, index) => (
                  <li key={index}>{metric}</li>
                ))}
              </ul>
              
              <div className="modal-code-title">
                <Code size={14} style={{ marginRight: '6px' }} />
                <span>Architecture Spec Config / Manifest:</span>
              </div>
              <div className="modal-code-wrapper">
                <pre>
                  <code>{selectedProject.codeSnippet}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
