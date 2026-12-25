"use client";

import { memo } from "react";
import { Calendar, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PriorityBadge } from "@/components/tasks/TaskBadges";

const STATUSES = ["To Do", "In Progress", "Completed"];

const TaskCard = memo(function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-4 shadow-xs transition-colors hover:border-zinc-300">
      {/* Top Row: Priority Badge + Actions Menu */}
      <div className="flex items-center justify-between gap-2">
        <PriorityBadge priority={task.priority} />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-7 w-7 text-zinc-400 hover:text-zinc-900" aria-label="Task options">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(task)}>
              <Pencil className="mr-2 h-3.5 w-3.5" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDelete(task.id)} className="text-rose-600 focus:text-rose-600">
              <Trash2 className="mr-2 h-3.5 w-3.5" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Body: Title + 2-Line Description */}
      <div className="mt-2.5">
        <h4 className="text-sm font-medium leading-snug text-zinc-950">{task.title}</h4>
        {task.description && (
          <p className="mt-1 line-clamp-2 text-sm text-zinc-500">{task.description}</p>
        )}
      </div>

      {/* Footer: Due Date + Quick Status Switcher */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-zinc-100 pt-3">
        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-zinc-500">
          <Calendar className="h-3.5 w-3.5 text-zinc-400" />
          {task.dueDate || "No date"}
        </span>

        <Select value={task.status} onValueChange={(val) => onStatusChange(task.id, val)}>
          <SelectTrigger className="h-7 w-[124px] border-zinc-200 bg-zinc-50 text-xs font-medium text-zinc-700" aria-label="Change status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STATUSES.map((st) => (
              <SelectItem key={st} value={st} className="text-xs">
                {st}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </article>
  );
});

export default TaskCard;