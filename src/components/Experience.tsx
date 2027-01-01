import { Calendar, MapPin, Award, Briefcase, GraduationCap, ExternalLink } from 'lucide-react';

const Experience = () => {
  const workExperience = [
    {
      roleType: 'Full-time',
      title: 'Software Engineer',
      company: 'National Australia Bank (NAB)',
      location: 'India',
      duration: 'Aug 2026 – Present',
      highlights: [
        'Engineered Trade Document Extraction, an AI solution to extract, classify, and validate trade finance documents using a Spring Boot backend, React frontend, and Claude LLM; estimated to reduce per-document processing time by 80% and cost by 75% for India operations.',
        'On the Agentic AI Platform team, added timeouts to 10 of 12 tools in a banking-operations AI agent using Strands SDK and AWS Bedrock AgentCore, reducing worst-case hang time from 70 minutes to 2 minutes.',
        'Automated 12 end-to-end regression tests for an invoice finance web application using Java, Selenium WebDriver, and TestNG, covering payment matching, invoice verification, user permissions, and task workflows; raised regression coverage of the client Home screens from 50% to 100%.',
      ],
    },
    {
      roleType: 'Internship',
      title: 'Software Engineering Intern',
      company: 'HSV Digital',
      location: 'Remote',
      duration: 'Jun 2025 – Aug 2025',
      highlights: [
        'Designed and implemented an autonomous LLM evaluation pipeline for HydraDB using dynamic cron scheduling and queue-based workers, automating 100+ ingestion and retrieval evaluations and eliminating manual test execution.',
        'Integrated Braintrust into the evaluation workflow, capturing evaluation runs with structured inputs, outputs, retrieval traces, and scores, enabling persistent and searchable observability.',
        'Executed and analyzed ingestion and retrieval test cases, uncovering 10+ issues across retrieval quality, evaluation reporting, and Braintrust logging, improving evaluation reliability.',
      ],
    },
  ];

  const achievements = [
    {
      title: '500+ DSA Problems Solved',
      meta: 'Competitive Programming',
      description:
        'Solved 500+ Data Structures & Algorithms problems across LeetCode, GeeksforGeeks, and Code360, achieving Level 7 (Expert) on Code360.',
      url: '',
    },
    {
      title: 'Java Spring Framework, Spring Boot & Spring AI – Gen AI',
      meta: 'Udemy · 55-hour course',
      description:
        'Completed a 55-hour course covering Spring Boot, Hibernate, JPA, REST APIs, Maven, and Spring AI.',
      url: 'https://ude.my/UC-8a7eeb51-a416-4a60-8cbc-1fd9ee3a5735',
    },
    {
      title: 'AI Coding for Real Engineers Cohort',
      meta: '11 Workshops',
      description:
        'Trained in AI-assisted engineering covering AI agents, Claude Code, RAG, prompt engineering, and AI SDKs.',
      url: 'https://drive.google.com/file/d/1pKJ1NBVfgZFq_Us0c44tGyREMsVt5P6X/view?usp=sharing',
    },
    {
      title: 'AWS Cloud Practitioner Essentials',
      meta: 'AWS Training',
      description:
        'Learned core AWS services, cloud computing, security, and infrastructure through AWS Cloud Practitioner Essentials training.',
      url: '',
    },
    {
      title: 'AI SDK v6 Crash Course Workshop',
      meta: 'Workshop',
      description:
        'Hands-on workshop covering streaming AI workflows, tool calling, and UI integration with Vercel AI SDK v6.',
      url: 'https://drive.google.com/file/d/1xIN1_IQs7TXEIw9JDfWgo_-UX3iv7AT-/view?usp=sharing',
    },
    {
      title: 'The Complete Full-Stack Web Development Bootcamp',
      meta: 'Udemy',
      description:
        'Completed full-stack web development training spanning HTML, CSS, JavaScript, Node.js, Express.js, PostgreSQL, and React.',
      url: 'https://ude.my/UC-1739315a-9a9e-4dd9-bd7b-7624b9171953',
    },
    {
      title: 'Postman Student Expert',
      meta: 'Postman',
      description:
        'Earned the Postman Student Expert credential for API testing, collections, workflows, and REST API fundamentals.',
      url: '',
    },
    {
      title: 'Smart India Hackathon 2025',
      meta: 'Mar 2025 · National Level',
      description:
        'Participated in Smart India Hackathon 2025, collaborating across teams to build innovative solutions for national problems.',
      url: '',
    },
    {
      title: 'Code Rush 2025',
      meta: 'Feb 2025 · Online',
      description:
        'Competed in Code Rush 2025, solving complex algorithmic challenges alongside coders nationwide.',
      url: '',
    },
  ];

  return (
    <section id="experience" className="py-16 border-t border-line">
      <div className="container mx-auto px-6">
        <div className="mb-14">
          <p className="eyebrow">Journey</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">Experience &amp; achievements</h2>
        </div>

        {/* Work Experience Timeline */}
        <div className="max-w-4xl">
          <h3 className="text-sm font-mono uppercase tracking-wider text-muted mb-6">Experience</h3>
          <div className="relative">
            <div className="absolute left-[15px] top-2 bottom-2 w-px bg-line"></div>

            {workExperience.map((exp, index) => (
              <div key={index} className="relative pl-12 pb-10 last:pb-0">
                <div className="absolute left-0 top-0.5">
                  <div className="w-8 h-8 bg-paper border border-line rounded-full flex items-center justify-center">
                    <Briefcase size={15} className="text-accent" strokeWidth={1.75} />
                  </div>
                </div>

                <div className="card group">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="chip">{exp.roleType}</span>
                    <div className="flex items-center text-sm text-muted">
                      <Calendar size={14} className="mr-1.5" />
                      {exp.duration}
                    </div>
                  </div>

                  <h4 className="text-xl font-semibold mb-1.5 group-hover:text-accent transition-colors">
                    {exp.title}
                  </h4>

                  <div className="flex flex-wrap items-center text-muted mb-4 text-sm gap-y-1">
                    <span className="font-medium text-ink">{exp.company}</span>
                    <span className="mx-2">•</span>
                    <div className="flex items-center">
                      <MapPin size={14} className="mr-1" />
                      {exp.location}
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {exp.highlights.map((bullet, bulletIndex) => (
                      <li key={bulletIndex} className="flex items-start text-sm text-muted leading-relaxed">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="max-w-4xl mt-14">
          <h3 className="text-sm font-mono uppercase tracking-wider text-muted mb-6">Education</h3>
          <div className="card flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-11 h-11 rounded-xl border border-line flex items-center justify-center shrink-0">
              <GraduationCap size={20} className="text-accent" strokeWidth={1.75} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-lg font-semibold text-ink">
                B.Tech in Computer Science and Engineering
              </h4>
              <p className="text-sm text-muted mt-1">
                <span className="font-medium text-ink">Netaji Subhas University of Technology</span>
                <span className="mx-2">•</span>
                <span>Nov 2022 – Jun 2026</span>
              </p>
            </div>
            <span className="chip font-mono text-ink self-start sm:self-center shrink-0">
              CGPA: 7.95 / 10
            </span>
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-14">
          <h3 className="text-sm font-mono uppercase tracking-wider text-muted mb-6">Achievements</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((item, index) => {
              const Wrapper = item.url ? 'a' : 'div';
              return (
                <Wrapper
                  key={index}
                  {...(item.url ? { href: item.url, target: '_blank', rel: 'noreferrer' } : {})}
                  className="card flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl border border-line flex items-center justify-center shrink-0 group-hover:border-ink transition-colors">
                    <Award size={17} className="text-accent" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-ink leading-snug group-hover:text-accent transition-colors">
                        {item.title}
                      </h4>
                      {item.url && (
                        <ExternalLink
                          size={15}
                          className="text-muted shrink-0 mt-0.5 group-hover:text-accent transition-colors"
                        />
                      )}
                    </div>
                    <p className="text-xs font-mono uppercase tracking-wider text-accent mt-1">
                      {item.meta}
                    </p>
                    <p className="text-sm text-muted leading-relaxed mt-2">
                      {item.description}
                    </p>
                  </div>
                </Wrapper>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;