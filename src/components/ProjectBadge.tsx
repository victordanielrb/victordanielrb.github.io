import { useLanguage } from '../context/LanguageContext'
import type { Project } from '../i18n/translations'

interface ProjectBadgeProps {
  project: Project
  className?: string
}

export default function ProjectBadge({ project, className = '' }: ProjectBadgeProps) {
  const { t } = useLanguage()

  return (
    <>
      <span
        className={`brutal font-bold uppercase px-2 py-0.5 rounded-full border-[2px] border-zinc-100 text-white [--brutal-x:2px] [--brutal-y:2px] ${
          project.personal ? 'bg-purple-500' : 'bg-indigo-500'
        } ${className}`}
      >
        {project.personal ? t.projects.personalBadge : t.projects.educationalBadge}
      </span>
      {project.semester && (
        <span
          className={`font-bold tabular-nums px-2 py-0.5 rounded-full border-[2px] border-zinc-100/40 text-zinc-300 ${className}`}
          title={t.projects.semesterLabel}
        >
          {project.semester.year}/{project.semester.term}
        </span>
      )}
      {project.inProgress && (
        <span
          className={`inline-flex items-center gap-1.5 font-bold uppercase px-2 py-0.5 rounded-full border-[2px] border-amber-300/60 text-amber-300 ${className}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" aria-hidden="true" />
          {t.projects.inProgressBadge}
        </span>
      )}
    </>
  )
}
