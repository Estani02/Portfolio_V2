import CssIcon from '@/assets/svgs/skills/CssIcon'
import ExpressIcon from '@/assets/svgs/skills/ExpressIcon'
import FigmaIcon from '@/assets/svgs/skills/FigmaIcon'
import GitIcon from '@/assets/svgs/skills/GitIcon'
import HtmlIcon from '@/assets/svgs/skills/HtmlIcon'
import JavascriptIcon from '@/assets/svgs/skills/JavascriptIcon'
import NextIcon from '@/assets/svgs/skills/NextIcon'
import NodeIcon from '@/assets/svgs/skills/NodeIcon'
import PostgresIcon from '@/assets/svgs/skills/PostgresIcon'
import ReactIcon from '@/assets/svgs/skills/ReactIcon'
import TailwindIcon from '@/assets/svgs/skills/TailwindIcon'
import TypescriptIcon from '@/assets/svgs/skills/TypescriptIcon'
import PythonIcon from '@/assets/svgs/skills/PythonIcon'
import MongoIcon from '@/assets/svgs/skills/MongoIcon'

const SKILLS = [
  { name: 'HTML', Icon: HtmlIcon },
  { name: 'CSS', Icon: CssIcon, className: 'h-12 max-w-[49px]' },
  { name: 'JavaScript', Icon: JavascriptIcon },
  { name: 'TypeScript', Icon: TypescriptIcon },
  { name: 'React', Icon: ReactIcon },
  { name: 'Next.js', Icon: NextIcon },
  { name: 'Tailwind CSS', Icon: TailwindIcon },
  { name: 'Node.js', Icon: NodeIcon },
  { name: 'Express', Icon: ExpressIcon },
  { name: 'PostgreSQL', Icon: PostgresIcon },
  { name: 'MongoDB', Icon: MongoIcon },
  { name: 'Python', Icon: PythonIcon },
  { name: 'Git', Icon: GitIcon },
  { name: 'Figma', Icon: FigmaIcon },
]

function SkillsCard() {
  return (
    <ul
      aria-label="Skills"
      className="col-span-2 grid h-full grid-cols-4 place-content-center place-items-center gap-4 rounded-2xl bg-gradient-to-tl from-[#cc2b5e]/30 to-[#753a88]/30 p-5 text-center shadow-2xl shadow-[#cc2b5e]/30 md:col-span-1 md:gap-3 lg:gap-5 xl:col-start-1 xl:row-start-4 xl:gap-8 xl:p-8"
    >
      {SKILLS.map(({ name, Icon, className }) => (
        <li key={name} className="flex w-full justify-center" title={name}>
          <Icon
            aria-label={name}
            className={`w-full ${className ?? 'h-10 max-w-[40px]'}`}
            role="img"
          />
        </li>
      ))}
    </ul>
  )
}

export default SkillsCard
