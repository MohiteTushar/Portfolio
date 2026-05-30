import AnimatedSection from '../ui/AnimatedSection'
import SkillBar from '../ui/SkillBar'
import { techSkills, profSkills } from '../../data/skills'

export default function Skills() {
  return (
    <AnimatedSection id="skills" className="section-padding bg-slate-100/50 dark:bg-slate-800/30">
      <div className="container-width">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-cyan-500">⚡</span> Technical Skills
            </h3>
            {techSkills.map((s, i) => (
              <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 0.1} />
            ))}
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-purple-500">🎯</span> Professional Skills
            </h3>
            {profSkills.map((s, i) => (
              <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
