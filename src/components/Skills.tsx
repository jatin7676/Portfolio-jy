import Reveal from './Reveal';
import Carousel from './Carousel';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['Java', 'JavaScript', 'TypeScript', 'C++', 'SQL', 'HTML', 'CSS'],
    },
    {
      title: 'Frameworks',
      skills: [
        'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Spring MVC', 'Hibernate',
        'React.js', 'Next.js', 'Tailwind CSS', 'REST APIs',
        'Node.js', 'Express.js', 'NestJS',
      ],
    },
    {
      title: 'Testing',
      skills: [
        'Selenium WebDriver', 'TestNG', 'JUnit 5', 'Mockito',
        'Test Automation', 'Regression Testing', 'Unit Testing', 'Postman',
      ],
    },
    {
      title: 'AI & Agents',
      skills: [
        'LLMs', 'RAG', 'AI Agents', 'Prompt Engineering',
        'Strands SDK', 'AWS Bedrock AgentCore', 'Claude LLM',
        'Claude Code', 'Braintrust', 'Vercel AI SDK', 'OpenAI API',
      ],
    },
    {
      title: 'Databases',
      skills: ['PostgreSQL', 'pgvector', 'MySQL', 'MongoDB', 'Supabase', 'HydraDB'],
    },
    {
      title: 'Developer Tools',
      skills: ['Git', 'GitHub', 'Docker', 'Maven', 'Gradle', 'IntelliJ IDEA', 'VS Code'],
    },
    {
      title: 'Concepts',
      skills: ['Data Structures & Algorithms', 'OOP', 'Microservices', 'DBMS', 'Operating Systems'],
    },
  ];

  return (
    <section id="skills" className="py-16 border-t border-line">
      <div className="container mx-auto px-6">
        <div className="mb-14">
          <p className="eyebrow">Skills</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">Skills &amp; expertise</h2>
        </div>

        <Reveal>
        <Carousel>
          {skillCategories.map((category, index) => (
            <div key={index} className="snap-center shrink-0 w-[80%] sm:w-[46%] lg:w-[300px] flex">
            <div className="card w-full">
              <h3 className="text-sm font-mono uppercase tracking-wider text-accent mb-5">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            </div>
          ))}
        </Carousel>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
