"use client";

import { useState, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import { FolderKanban, ListTodo, CheckCircle2, Clock, Plus } from "lucide-react";
import { useTaskBoard } from "@/context/TaskBoardContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ProjectCard from "@/components/projects/ProjectCard";

// Code-split the modal so it only loads when needed
const ProjectFormModal = dynamic(() => import("@/components/projects/ProjectFormModal"), {
  ssr: false,
});

export default function DashboardView({ showStats = true }) {
  const { projects, tasks, addProject, updateProject, deleteProject } = useTaskBoard();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  // Memoize summary metrics
  const stats = useMemo(() => {
    const totalProjects = projects.length;
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((t) => t.status === "Completed").length;
    const pendingTasks = totalTasks - completedTasks;
    const completionPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    return { totalProjects, totalTasks, completedTasks, pendingTasks, completionPct };
  }, [projects, tasks]);

  const handleOpenCreate = useCallback(() => {
    setEditingProject(null);
    setModalOpen(true);
  }, []);

  const handleOpenEdit = useCallback((project) => {
    setEditingProject(project);
    setModalOpen(true);
  }, []);

  const handleSubmitProject = useCallback(
    (formData) => {
      if (editingProject) {
        updateProject(editingProject.id, formData);
      } else {
        addProject(formData);
      }
    },
    [editingProject, addProject, updateProject]
  );

  const statCards = [
    { label: "Total Projects", value: stats.totalProjects, sub: "Active workspace boards", icon: FolderKanban, accent: "bg-zinc-100 text-zinc-700" },
    { label: "Total Tasks", value: stats.totalTasks, sub: "Across all projects", icon: ListTodo, accent: "bg-zinc-100 text-zinc-700" },
    { label: "Completed Tasks", value: stats.completedTasks, sub: `${stats.completionPct}% overall completion`, icon: CheckCircle2, accent: "bg-emerald-50 text-emerald-600" },
    { label: "Pending Tasks", value: stats.pendingTasks, sub: "To Do & In Progress", icon: Clock, accent: "bg-zinc-100 text-zinc-700" },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
            {showStats ? "Dashboard" : "Projects"}
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            {showStats ? "Track project progress and task completion at a glance." : "Create, edit, or open any project board."}
          </p>
        </div>
        <Button onClick={handleOpenCreate} className="bg-zinc-900 text-white hover:bg-zinc-800">
          <Plus className="mr-1.5 h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Summary Stats Row (Dashboard only) */}
      {showStats && (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map(({ label, value, sub, icon: Icon, accent }) => (
            <Card key={label} className="rounded-xl border-zinc-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-500">{label}</span>
                <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${accent}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950">{value}</p>
              <p className="mt-1 text-xs text-zinc-500">{sub}</p>
            </Card>
          ))}
        </section>
      )}

      {/* Active Projects Grid */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-zinc-950">Active Projects</h2>
          <span className="text-xs font-medium text-zinc-500">
            {projects.length} {projects.length === 1 ? "project" : "projects"}
          </span>
        </div>

        {projects.length === 0 ? (
          <Card className="rounded-xl border-dashed border-zinc-300 bg-white p-10 text-center">
            <p className="text-sm font-medium text-zinc-900">No projects yet</p>
            <p className="mt-1 text-sm text-zinc-500">Create your first project to start managing tasks.</p>
            <Button onClick={handleOpenCreate} className="mt-4 bg-zinc-900 text-white hover:bg-zinc-800">
              <Plus className="mr-1.5 h-4 w-4" />
              New Project
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                tasks={tasks.filter((t) => t.projectId === project.id)}
                onEdit={handleOpenEdit}
                onDelete={deleteProject}
              />
            ))}
          </div>
        )}
      </section>

      <ProjectFormModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        initialData={editingProject}
        onSubmit={handleSubmitProject}
      />
    </div>
  );
}