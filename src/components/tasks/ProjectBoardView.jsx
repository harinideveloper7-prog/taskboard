"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowLeft, Plus, Search } from "lucide-react";
import { useTaskBoard } from "@/context/TaskBoardContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import TaskCard from "@/components/tasks/TaskCard";

const TaskFormModal = dynamic(() => import("@/components/tasks/TaskFormModal"), { ssr: false });

const COLUMNS = [
  { key: "To Do", dot: "bg-zinc-400" },
  { key: "In Progress", dot: "bg-sky-500" },
  { key: "Completed", dot: "bg-emerald-500" },
];

export default function ProjectBoardView({ projectId }) {
  const { projects, tasks, addTask, updateTask, deleteTask } = useTaskBoard();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [defaultStatus, setDefaultStatus] = useState("To Do");

  const project = projects.find((p) => p.id === projectId);

  const filteredTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tasks.filter((t) => {
      if (t.projectId !== projectId) return false;
      if (q && !t.title.toLowerCase().includes(q)) return false;
      if (statusFilter !== "All" && t.status !== statusFilter) return false;
      if (priorityFilter !== "All" && t.priority !== priorityFilter) return false;
      return true;
    });
  }, [tasks, projectId, searchQuery, statusFilter, priorityFilter]);

  const hasActiveFilter = searchQuery.trim() !== "" || statusFilter !== "All" || priorityFilter !== "All";

  const handleOpenCreate = useCallback((status = "To Do") => {
    setEditingTask(null);
    setDefaultStatus(status);
    setModalOpen(true);
  }, []);

  const handleOpenEdit = useCallback((task) => {
    setEditingTask(task);
    setModalOpen(true);
  }, []);

  const handleSubmitTask = useCallback(
    (formData) => {
      if (editingTask) {
        updateTask(editingTask.id, formData);
      } else {
        addTask({ ...formData, projectId });
      }
    },
    [editingTask, addTask, updateTask, projectId]
  );

  const handleStatusChange = useCallback(
    (taskId, newStatus) => updateTask(taskId, { status: newStatus }),
    [updateTask]
  );

  if (!project) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center">
        <p className="text-sm font-medium text-zinc-900">Project not found.</p>
        <Button asChild variant="outline" className="mt-4">
          <Link href="/">Back to Dashboard</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <Link href="/" className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-950">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Dashboard
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">{project.name}</h1>
          <p className="mt-1 max-w-2xl text-sm text-zinc-500">{project.description}</p>
        </div>
        <Button onClick={() => handleOpenCreate("To Do")} className="self-start bg-zinc-900 text-white hover:bg-zinc-800">
          <Plus className="mr-1.5 h-4 w-4" />
          Add Task
        </Button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-zinc-200 bg-white p-3 shadow-xs">
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks by title..."
            className="bg-zinc-50/70 pl-9 focus:bg-white"
          />
        </div>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[150px]" aria-label="Filter by status">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Statuses</SelectItem>
            <SelectItem value="To Do">To Do</SelectItem>
            <SelectItem value="In Progress">In Progress</SelectItem>
            <SelectItem value="Completed">Completed</SelectItem>
          </SelectContent>
        </Select>

        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger className="w-[150px]" aria-label="Filter by priority">
            <SelectValue placeholder="All Priorities" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Priorities</SelectItem>
            <SelectItem value="High">High</SelectItem>
            <SelectItem value="Medium">Medium</SelectItem>
            <SelectItem value="Low">Low</SelectItem>
          </SelectContent>
        </Select>

        {hasActiveFilter && (
          <Button
            variant="ghost"
            onClick={() => {
              setSearchQuery("");
              setStatusFilter("All");
              setPriorityFilter("All");
            }}
            className="text-zinc-600 hover:text-zinc-950"
          >
            Reset
          </Button>
        )}
      </div>

      {/* 3-Column Board */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {COLUMNS.map(({ key, dot }) => {
          const colTasks = filteredTasks.filter((t) => t.status === key);
          return (
            <div key={key} className="flex flex-col rounded-xl border border-zinc-200/70 bg-zinc-100/60 p-3">
              <div className="flex items-center justify-between px-1 pb-3">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${dot}`} />
                  <h2 className="text-sm font-semibold text-zinc-900">{key}</h2>
                  <span className="rounded-full border border-zinc-200 bg-white px-2 py-0.5 text-xs font-medium text-zinc-600">
                    {colTasks.length}
                  </span>
                </div>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-zinc-500 hover:text-zinc-950" onClick={() => handleOpenCreate(key)} aria-label={`Add task to ${key}`}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-3">
                {colTasks.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-zinc-200 bg-white/50 p-6 text-center text-xs text-zinc-400">
                    No tasks in {key}
                  </div>
                ) : (
                  colTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onEdit={handleOpenEdit}
                      onDelete={deleteTask}
                      onStatusChange={handleStatusChange}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      <TaskFormModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        initialData={editingTask}
        defaultStatus={defaultStatus}
        onSubmit={handleSubmitTask}
      />
    </div>
  );
}