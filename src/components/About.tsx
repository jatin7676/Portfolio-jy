import { Briefcase, GraduationCap, Code2, Brain } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Briefcase,
      title: "Current Role",
      description: "Software Engineer at National Australia Bank (NAB), building AI and banking-operations software"
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "B.Tech in Computer Science & Engineering, NSUT (2022–2026) · 7.95 / 10 CGPA"
    },
    {
      icon: Brain,
      title: "Problem Solver",
      description: "Solved 500+ DSA problems across LeetCode, GFG, and Code360 (Level 7 Expert)"
    },
    {
      icon: Code2,
      title: "Technical Focus",
      description: "Spring Boot, React/Next.js, Agentic AI, RAG, PostgreSQL/pgvector, and test automation"
    }
  ];

  return (
    <section id="about" className="py-16 border-t border-line">
      <div className="container mx-auto px-6">
        <div className="mb-14">
          <p className="eyebrow">About</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">A little about me</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="space-y-5 text-lg text-muted leading-relaxed">
              <p>
                Hello! I'm <span className="font-semibold text-ink">Jatin Yadav</span>, a Software Engineer at
                <span className="text-ink font-semibold"> National Australia Bank (NAB)</span> and a Computer Science
                and Engineering graduate from
                <span className="text-ink font-semibold"> Netaji Subhas University of Technology</span>
                {' '}(2022–2026, <span className="text-ink font-semibold">7.95/10 CGPA</span>).
              </p>

              <p>
                I build reliable full-stack applications and AI-powered systems across Java/Spring Boot,
                React/Next.js, RAG, agentic AI (Strands SDK, AWS Bedrock AgentCore), and automated testing
                (Selenium, TestNG, JUnit 5). Alongside engineering work, I stay sharp through DSA and
                competitive problem solving.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {['Agentic AI', 'Full-Stack Dev', 'Test Automation', 'Problem Solving', 'Quick Learner'].map((trait) => (
                <span key={trait} className="chip">
                  {trait}
                </span>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div key={index} className="card">
                <item.icon size={28} className="text-accent mb-4" strokeWidth={1.75} />
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;