import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAppState } from "@/context/AppContext"
import { MainShell } from "@/components/layout/MainShell"
import { Icon } from "@/components/ui/Icon"
import type { ProjectStatus, UserProject } from "@/types"

export function MyProjectsScreen() {
  const navigate = useNavigate()
  const {
    projects,
    hasStartedProject,
    pauseProject,
    resumeProject,
    deleteProject,
  } = useAppState()

  const [statusFilter, setStatusFilter] = useState<"all" | ProjectStatus>("all")
  const [projectToDelete, setProjectToDelete] = useState<UserProject | null>(
    null,
  )

  const projectList: UserProject[] = Object.values(projects).sort((a, b) => {
    const score = (p: UserProject) =>
      p.status === "in-progress" ? 3 : p.status === "paused" ? 2 : 1
    const diff = score(b) - score(a)
    if (diff !== 0) return diff
    return (
      new Date(b.lastUpdatedAt).getTime() - new Date(a.lastUpdatedAt).getTime()
    )
  })

  const filteredProjects =
    statusFilter === "all"
      ? projectList
      : projectList.filter((p) => p.status === statusFilter)

  const handleResume = (project: UserProject) => {
    resumeProject(project.ideaId)
    navigate(`/journey/6/${project.ideaId}`)
  }

  const handleTogglePause = (project: UserProject) => {
    if (project.status === "paused") {
      resumeProject(project.ideaId)
    } else {
      pauseProject(project.ideaId)
    }
  }

  return (
    <MainShell
      title="My Projects"
      eyebrow="Hands-on journey"
      onBack={() => navigate("/home")}
    >
      {hasStartedProject && projectList.length > 0 ? (
        <>
          {/* Status Filter Tabs */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 text-xs font-semibold scrollbar-none">
            {[
              { id: "all", label: `All (${projectList.length})` },
              {
                id: "in-progress",
                label: `In progress (${
                  projectList.filter((p) => p.status === "in-progress").length
                })`,
              },
              {
                id: "paused",
                label: `Paused (${
                  projectList.filter((p) => p.status === "paused").length
                })`,
              },
              {
                id: "completed",
                label: `Completed (${
                  projectList.filter((p) => p.status === "completed").length
                })`,
              },
            ].map((tab) => (
              <button
                type="button"
                key={tab.id}
                onClick={() => setStatusFilter(tab.id as "all" | ProjectStatus)}
                className={`min-h-9 shrink-0 rounded-xl px-3 transition-colors ${
                  statusFilter === tab.id
                    ? "bg-[#246B49] text-white shadow-xs"
                    : "bg-[#EEF3ED] text-[#4F6254] hover:bg-[#E3EDE2]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Project List */}
          <div className="mt-4 space-y-3.5">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project) => {
                const totalSteps = Math.max(1, project.totalSteps)
                const currentStepTitle =
                  project.status === "completed"
                    ? "All steps completed"
                    : (project.customPlan[
                        Math.min(project.currentStep, totalSteps - 1)
                      ]?.title ?? "Prepare your space")

                const percent =
                  project.status === "completed"
                    ? 100
                    : Math.round(((project.currentStep + 1) / totalSteps) * 100)

                return (
                  <article
                    key={project.ideaId}
                    className="rounded-2xl border border-[#E3ECE1] bg-white p-4 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          project.status === "completed"
                            ? "bg-[#DDEBDD] text-[#246B49]"
                            : project.status === "paused"
                              ? "bg-[#F7EFE1] text-[#7A643E]"
                              : "bg-[#EDF5ED] text-[#246B49]"
                        }`}
                      >
                        {project.status === "completed"
                          ? "Completed"
                          : project.status === "paused"
                            ? "Paused"
                            : "In progress"}
                      </span>
                      <span className="text-xs font-semibold text-[#667068]">
                        {percent}%
                      </span>
                    </div>

                    <h2 className="mt-1.5 text-base font-bold text-[#142318]">
                      {project.title}
                    </h2>
                    <p className="mt-1 text-xs text-[#5D6F62]">
                      {project.status === "completed" ? (
                        <span className="text-[#246B49] font-medium">
                          ✓ Finished and tried
                        </span>
                      ) : (
                        <>
                          Current step:{" "}
                          <span className="text-[#1E2D22] font-semibold">
                            {currentStepTitle}
                          </span>
                        </>
                      )}
                    </p>

                    {/* Progress bar */}
                    <div className="mt-3.5 h-2 overflow-hidden rounded-full bg-[#EAEFE8]">
                      <div
                        className="h-full rounded-full bg-[#246B49] transition-all duration-300"
                        style={{ width: `${percent}%` }}
                      />
                    </div>

                    {/* Action buttons */}
                    <div className="mt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleResume(project)}
                        className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#246B49] text-xs font-bold text-white shadow-xs transition hover:bg-[#1C5439]"
                      >
                        <span>
                          {project.status === "completed"
                            ? "Revisit reflection"
                            : "Resume step"}
                        </span>
                        <Icon name="arrow" size={14} />
                      </button>

                      {project.status !== "completed" && (
                        <button
                          type="button"
                          onClick={() => handleTogglePause(project)}
                          className="min-h-11 rounded-xl border border-[#DCE4DA] bg-white px-3 text-xs font-semibold text-[#485D4E] hover:bg-[#F4F8F4]"
                        >
                          {project.status === "paused" ? "Resume" : "Pause"}
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setProjectToDelete(project)}
                        title="Delete this project"
                        aria-label={`Delete project ${project.title}`}
                        className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#E8D4D4] bg-[#FFFBFB] text-[#8C3434] transition hover:bg-[#FCEEEE]"
                      >
                        <Icon name="trash" size={16} />
                      </button>
                    </div>
                  </article>
                )
              })
            ) : (
              <div className="rounded-[24px] border border-dashed border-[#D2DDD0] bg-white p-7 text-center">
                <p className="text-sm font-bold text-[#18261D]">
                  No {statusFilter} projects
                </p>
                <button
                  type="button"
                  onClick={() => setStatusFilter("all")}
                  className="mt-2 text-xs font-bold text-[#246B49] underline"
                >
                  Show all projects
                </button>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="rounded-[24px] border border-dashed border-[#D2DDD0] bg-white p-8 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#EAF2E8] text-[#246B49]">
            <Icon name="folder" size={22} />
          </div>
          <h2 className="mt-3 text-base font-bold text-[#142318]">
            No projects started yet
          </h2>
          <p className="mx-auto mt-1 max-w-[260px] text-xs leading-relaxed text-[#5C6E61]">
            When you try an idea, it will appear here so you can pause, resume,
            and track your progress.
          </p>
          <button
            type="button"
            onClick={() => navigate("/discover")}
            className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#246B49] px-4.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#1C5439]"
          >
            <span>Discover activities</span>
            <Icon name="arrow" size={15} />
          </button>
        </div>
      )}
      {/* Permanent Deletion Confirmation Modal */}
      {projectToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-[24px] border border-[#E3ECE1] bg-white p-6 shadow-xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-[#FDEEEE] text-[#A82828]">
              <Icon name="trash" size={22} />
            </div>
            <h3 className="mt-3.5 text-lg font-bold text-[#142318]">
              Delete project?
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#5C6E61]">
              Are you sure you want to delete{" "}
              <strong className="text-[#142318]">
                "{projectToDelete.title}"
              </strong>
              ? Your step progress will be cleared. This activity will always
              remain available in Discover.
            </p>
            {projectToDelete.status === "completed" && (
              <p className="mt-2 text-[11px] font-semibold text-[#8C3434]">
                Note: This will also remove your completed reflection record.
              </p>
            )}

            <div className="mt-6 flex gap-2">
              <button
                type="button"
                onClick={() => setProjectToDelete(null)}
                className="flex-1 rounded-xl border border-[#DCE4DA] py-2.5 text-xs font-bold text-[#485D4E] hover:bg-[#F4F8F4]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteProject(projectToDelete.ideaId)
                  setProjectToDelete(null)
                }}
                className="flex-1 rounded-xl bg-[#C83434] py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#A82525]"
              >
                Delete project
              </button>
            </div>
          </div>
        </div>
      )}
    </MainShell>
  )
}
