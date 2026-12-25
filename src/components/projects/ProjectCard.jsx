"use client";

import { memo } from "react";
import Link from "next/link";
import { Calendar, MoreHorizontal, Pencil, Trash2, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StatusBadge } from "@/components/tasks/TaskBadges";

const ProjectCard = memo(function ProjectCard({ project, tasks = [], onEdit, onDelete }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const status = total > 0 && completed === total ? "Completed" : total > 0 ? "In Progress" : "To Do";

  return (
    <Card className="group flex flex-col justify-between rounded-xl border-zinc-200 bg-white p-5 shadow-xs transition-colors hover:border-zinc-300">
      <div>
        <div className="flex items-start justify-between gap-3">
          <Link href={`/projects/${project.id}`} className="min-w-0 flex-1">
            <h3 className="truncate text-base font-semibold text-zinc-950 transition-colors group-hover:text-zinc-700">
              {project.name}
            </h3>
            <div className="mt-1.5">
              <StatusBadge status={status} />
            </div>
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-zinc-900" aria-label="Project options">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(project)}>
                <Pencil className="mr-2 h-3.5 w-3.5" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(project.id)} className="text-rose-600 focus:text-rose-600">
                <Trash2 className="mr-2 h-3.5 w-3.5" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <p className="mt-3 line-clamp-2 min-h-[2.5rem] text-sm text-zinc-500">
          {project.description || "No description added yet."}
        </p>
      </div>

      <div className="mt-5 space-y-2.5 border-t border-zinc-100 pt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-zinc-600">Progress</span>
          <span className="font-medium text-zinc-900">
            {completed} / {total} tasks
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              pct === 100 && total > 0 ? "bg-emerald-600" : "bg-zinc-900"
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex items-center justify-between pt-1 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {project.createdAt}
          </span>
          <Link
            href={`/projects/${project.id}`}
            className="inline-flex items-center gap-1 font-medium text-zinc-500 transition-colors hover:text-zinc-950"
          >
            Open <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </Card>
  );
});

export default ProjectCard;