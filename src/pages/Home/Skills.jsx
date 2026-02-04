import '../../styles/Skills.css'

export default function Skills() {
  const skillsData = {
    frontend: ['React', 'Angular'],
    backend_and_databases: ['Node.js', 'Python', 'MySQL', 'MariaDB', 'MongoDB', 'Amazon RDS', 'Express.js'],
    aws_cloud: ['Amazon Connect', 'Lambda', 'CloudFront', 'Amazon RDS', 'API Gateway'],
    tools: ['Git', 'Postman']
  }

  return (
    <div className="skills-section">
      <div className="skills-header">
        <span className="skills-prefix">&gt;</span>
        <span className="skills-label">skills.txt</span>
      </div>
      <div className="skills-content">
        <div className="skills-grid">
          {Object.entries(skillsData).map(([category, skills]) => (
            <div key={category} className="skills-category">
              <div className="skills-category-title">
                <span className="skills-quote">"</span>
                <span className="skills-category-name">{category}</span>
                <span className="skills-quote">":</span>
              </div>
              <div className="skills-list">
                {skills.map((skill, index) => (
                  <span key={index} className="skill-badge">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
