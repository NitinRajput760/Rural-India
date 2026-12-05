import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { MainShell } from "@/components/layout/MainShell"
import { Icon } from "@/components/ui/Icon"
import { VisualCard } from "@/components/ui/VisualCard"
import { ideas } from "@/data/ideas"
import { useTranslation } from "@/services/i18n"
import type { Idea, UserProject } from "@/types"

type UnifiedTab = "saved" | "in-progress" | "completed"

export function MyProjectsScreen({
  defaultTab = "in-progress",
}: {
  defaultTab?: UnifiedTab
}) {
  const navigate = useNavigate()
  const { t, lang, localizeIdea } = useTranslation()
  const {
    projects,
    savedIdeaIds,
    allIdeas,
    toggleSavedIdea,
    startOrResumeProject,
    openIdea,
    pauseProject,
    resumeProject,
    deleteProject,
  } = useAppState()

  const activeCatalogue = allIdeas.length > 0 ? allIdeas : ideas
  const projectList: UserProject[] = Object.values(projects).sort(
    (a, b) =>
      new Date(b.lastUpdatedAt).getTime() - new Date(a.lastUpdatedAt).getTime(),
  )

  const inProgressProjects = projectList.filter(
    (p) => p.status === "in-progress" || p.status === "paused",
  )
  const completedProjects = projectList.filter((p) => p.status === "completed")
  const savedIdeas: Idea[] = activeCatalogue.filter((idea) =>
    savedIdeaIds.includes(idea.id),
  )

  const [tab, setTab] = useState<UnifiedTab>(defaultTab)
  const [projectToDelete, setProjectToDelete] = useState<UserProject | null>(
    null,
  )

  const handleStartFromSaved = (idea: Idea) => {
    startOrResumeProject(idea)
    navigate(`/journey/5/${idea.id}`)
  }

  const handleOpenSavedDetails = (idea: Idea) => {
    openIdea(idea)
    navigate(`/journey/4/${idea.id}`)
  }

  const handleResume = (project: UserProject) => {
    resumeProject(project.ideaId)
    navigate(
      project.status === "completed"
        ? `/journey/7/${project.ideaId}`
        : `/journey/6/${project.ideaId}`,
    )
  }

  const handleTogglePause = (project: UserProject) => {
    if (project.status === "paused") {
      resumeProject(project.ideaId)
    } else {
      pauseProject(project.ideaId)
    }
  }

  return (
    <MainShell title={t("projects.title")} eyebrow={t("projects.eyebrow")}>
      {/* Three Unified Categories: Saved, In progress, Completed */}
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-[#EAEFE8] p-1">
        {[
          {
            id: "saved" as const,
            label: `${t("projects.tabSaved")} (${savedIdeas.length})`,
          },
          {
            id: "in-progress" as const,
            label: `${t("projects.tabInProgress")} (${inProgressProjects.length})`,
          },
          {
            id: "completed" as const,
            label: `${t("projects.tabCompleted")} (${completedProjects.length})`,
          },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`min-h-10 rounded-xl px-1.5 text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
              tab === item.id
                ? "bg-white text-[#1A4B30] shadow-xs"
                : "text-[#4D6153] hover:text-[#182B1E]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* TAB 1: SAVED IDEAS */}
      {tab === "saved" && (
        <div className="mt-4 space-y-3">
          {savedIdeas.length > 0 ? (
            savedIdeas.map((rawIdea) => {
              const idea = localizeIdea(rawIdea)
              const existingProject = projects[idea.id]

              return (
                <VisualCard
                  key={idea.id}
                  idea={rawIdea}
                  lang={lang}
                  variant="project"
                  eyebrow={idea.eyebrow}
                  title={idea.title}
                  description={idea.description}
                  onClick={() => handleOpenSavedDetails(idea)}
                  topRightSlot={
                    <button
                      type="button"
                      onClick={() => toggleSavedIdea(idea.id)}
                      aria-label={`Remove ${idea.title} from saved`}
                      className="flex size-8 items-center justify-center rounded-xl bg-[#246B49] text-white shadow-xs hover:bg-[#1C5439] cursor-pointer"
                    >
                      <Icon name="bookmark" size={15} />
                    </button>
                  }
                  footerSlot={
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          existingProject
                            ? handleResume(existingProject)
                            : handleStartFromSaved(idea)
                        }
                        className="flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#246B49] px-3 text-xs font-bold text-white shadow-2xs transition hover:bg-[#1C5439] cursor-pointer"
                      >
                        <span>
                          {existingProject
                            ? t("projects.continueProject")
                            : t("projects.startProject")}
                        </span>
                        <Icon name="arrow" size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenSavedDetails(idea)}
                        className="min-h-10 shrink-0 rounded-xl border border-[#DCE4DA] bg-white px-3 text-xs font-semibold text-[#415547] hover:bg-[#F4F8F4] cursor-pointer"
                      >
                        {t("projects.details")}
                      </button>
                    </div>
                  }
                />
              )
            })
          ) : (
            <div className="rounded-[24px] border border-dashed border-[#D2DDD0] bg-white p-8 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#EAF2E8] text-[#246B49]">
                <Icon name="bookmark" size={22} />
              </div>
              <h2 className="mt-3 text-base font-bold text-[#142318]">
                {t("projects.emptySavedTitle")}
              </h2>
              <p className="mx-auto mt-1 max-w-[250px] text-xs leading-relaxed text-[#4E6254]">
                {t("projects.emptySavedSub")}
              </p>
              <button
                type="button"
                onClick={() => navigate("/explore")}
                className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#246B49] px-4 text-xs font-bold text-white cursor-pointer"
              >
                <span>{t("home.exploreCta")}</span>
                <Icon name="arrow" size={14} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: IN PROGRESS */}
      {tab === "in-progress" && (
        <div className="mt-4 space-y-3">
          {inProgressProjects.length > 0 ? (
            inProgressProjects.map((project) => {
              const totalSteps = Math.max(1, project.totalSteps)
              const currentStepTitle =
                project.customPlan[Math.min(project.currentStep, totalSteps - 1)]
                  ?.title ?? "Prepare your space"
              const percent = Math.round(
                ((project.currentStep + 1) / totalSteps) * 100,
              )

              const matchedCat = activeCatalogue.find(
                (i) => i.id === project.ideaId,
              )
              const displayTitle = matchedCat
                ? localizeIdea(matchedCat).title
                : project.title

              const fallbackVisualIdea = matchedCat || {
                id: project.ideaId,
                title: displayTitle,
                eyebrow: project.eyebrow || "Project",
              }

              return (
                <VisualCard
                  key={project.ideaId}
                  idea={fallbackVisualIdea}
                  lang={lang}
                  variant="project"
                  title={displayTitle}
                  onClick={() => handleResume(project)}
                  topLeftSlot={
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-xs backdrop-blur-xs ${
                        project.status === "paused"
                          ? "bg-[#F7EFE1]/95 text-[#7A643E]"
                          : "bg-white/95 text-[#246B49]"
                      }`}
                    >
                      {project.status === "paused" ? "Paused" : "In progress"}
                    </span>
                  }
                  topRightSlot={
                    <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#3C4F42] shadow-xs backdrop-blur-xs">
                      Step {Math.min(project.currentStep + 1, totalSteps)} of{" "}
                      {totalSteps}
                    </span>
                  }
                  bodySlot={
                    <>
                      <p className="text-xs text-[#5D6F62]">
                        Next:{" "}
                        <span className="font-semibold text-[#1E2D22]">
                          {currentStepTitle}
                        </span>
                      </p>
                      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-[#EAEFE8]">
                        <div
                          className="h-full rounded-full bg-[#246B49] transition-all duration-300"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </>
                  }
                  footerSlot={
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleResume(project)}
                        className="flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#246B49] px-3 text-xs font-bold text-white shadow-2xs transition hover:bg-[#1C5439] cursor-pointer"
                      >
                        <span>{t("projects.resumeStep")}</span>
                        <Icon name="arrow" size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTogglePause(project)}
                        className="min-h-10 shrink-0 rounded-xl border border-[#DCE4DA] bg-white px-3 text-xs font-semibold text-[#415547] hover:bg-[#F4F8F4] cursor-pointer"
                      >
                        {project.status === "paused"
                          ? t("projects.resume")
                          : t("projects.pause")}
                      </button>
                      <button
                        type="button"
                        onClick={() => setProjectToDelete(project)}
                        aria-label={`Delete project ${project.title}`}
                        className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#E8D4D4] bg-[#FFFBFB] text-[#8C3434] hover:bg-[#FCEEEE] cursor-pointer"
                      >
                        <Icon name="trash" size={15} />
                      </button>
                    </div>
                  }
                />
              )
            })
          ) : (
            <div className="rounded-[24px] border border-dashed border-[#D2DDD0] bg-white p-8 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#EAF2E8] text-[#246B49]">
                <Icon name="folder" size={22} />
              </div>
              <h2 className="mt-3 text-base font-bold text-[#142318]">
                {t("projects.emptyProgressTitle")}
              </h2>
              <p className="mx-auto mt-1 max-w-[250px] text-xs leading-relaxed text-[#4E6254]">
                {t("projects.emptyProgressSub")}
              </p>
              <button
                type="button"
                onClick={() => navigate("/explore")}
                className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#246B49] px-4 text-xs font-bold text-white cursor-pointer"
              >
                <span>{t("home.exploreCta")}</span>
                <Icon name="arrow" size={14} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: COMPLETED (Tried experiments, not mastery claims) */}
      {tab === "completed" && (
        <div className="mt-4 space-y-3">
          {completedProjects.length > 0 ? (
            completedProjects.map((project) => {
              const matchedCat = activeCatalogue.find(
                (i) => i.id === project.ideaId,
              )
              const displayTitle = matchedCat
                ? localizeIdea(matchedCat).title
                : project.title

              const fallbackVisualIdea = matchedCat || {
                id: project.ideaId,
                title: displayTitle,
                eyebrow: project.eyebrow || "Completed",
              }

              return (
              <VisualCard
                key={project.ideaId}
                idea={fallbackVisualIdea}
                lang={lang}
                variant="project"
                title={displayTitle}
                onClick={() => handleResume(project)}
                topLeftSlot={
                  <span className="rounded-full bg-[#DDEBDD]/95 px-2.5 py-0.5 text-[11px] font-bold text-[#246B49] shadow-xs backdrop-blur-xs">
                    {t("projects.triedFinished")}
                  </span>
                }
                topRightSlot={
                  project.completedAt ? (
                    <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-[#4A5A4E] shadow-xs backdrop-blur-xs">
                      {new Date(project.completedAt).toLocaleDateString()}
                    </span>
                  ) : undefined
                }
                bodySlot={
                  project.reflections.learned ? (
                    <p className="text-xs italic text-[#4E6355]">
                      &ldquo;{project.reflections.learned}&rdquo;
                    </p>
                  ) : undefined
                }
                footerSlot={
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleResume(project)}
                      className="flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#CFE0D3] bg-[#F4F9F5] px-3 text-xs font-bold text-[#20593A] hover:bg-[#E7F3EA] cursor-pointer"
                    >
                      <span>{t("projects.revisitReflection")}</span>
                      <Icon name="arrow" size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setProjectToDelete(project)}
                      aria-label={`Delete project ${project.title}`}
                      className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#E8D4D4] bg-[#FFFBFB] text-[#8C3434] hover:bg-[#FCEEEE] cursor-pointer"
                    >
                      <Icon name="trash" size={15} />
                    </button>
                  </div>
                }
              />
              )
            })
          ) : (
            <div className="rounded-[24px] border border-dashed border-[#D2DDD0] bg-white p-8 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#EAF2E8] text-[#246B49]">
                <Icon name="check" size={22} />
              </div>
              <h2 className="mt-3 text-base font-bold text-[#142318]">
                {t("projects.emptyCompletedTitle")}
              </h2>
              <p className="mx-auto mt-1 max-w-[250px] text-xs leading-relaxed text-[#4E6254]">
                {t("projects.emptyCompletedSub")}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {projectToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-project-title"
        >
          <div className="w-full max-w-[340px] rounded-[24px] bg-white p-5 shadow-xl">
            <h3
              id="delete-project-title"
              className="text-base font-bold text-[#142318]"
            >
              Remove &ldquo;{projectToDelete.title}&rdquo;?
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#556358]">
              This will delete your saved steps and progress for this project on
              this device.
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setProjectToDelete(null)}
                className="min-h-10 flex-1 rounded-xl border border-[#DCE4DA] bg-white text-xs font-bold text-[#425548] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteProject(projectToDelete.ideaId)
                  setProjectToDelete(null)
                }}
                className="min-h-10 flex-1 rounded-xl bg-[#A83838] text-xs font-bold text-white cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </MainShell>
  )
}
