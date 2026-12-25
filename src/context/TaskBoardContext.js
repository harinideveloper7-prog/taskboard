"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { INITIAL_PROJECTS, INITIAL_TASKS } from "@/data/seedData";

const STORAGE_KEY = "taskboard_data_v1";
const TaskBoardContext = createContext(null);

export function TaskBoardProvider({ children }) {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [isLoaded, setIsLoaded] = useState(false);

 
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.projects) setProjects(parsed.projects);
        if (parsed.tasks) setTasks(parsed.tasks);
      }
    } catch (err) {
      console.error("Failed to read localStorage:", err);
    }
    setIsLoaded(true);
  }, []);

 
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ projects, tasks }));
    } catch (err) {
      console.error("Failed to save localStorage:", err);
    }
  }, [projects, tasks, isLoaded]);

 
  const addProject = useCallback((project) => {
    const newProject = {
      id: `proj-${Date.now()}`,
      name: project.name,
      description: project.description || "",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setProjects((prev) => [newProject, ...prev]);
  }, []);

  const updateProject = useCallback((id, updates) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  }, []);

  const deleteProject = useCallback((id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    setTasks((prev) => prev.filter((t) => t.projectId !== id));
  }, []);

  
  const addTask = useCallback((task) => {
    const newTask = { id: `task-${Date.now()}`, ...task };
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <TaskBoardContext.Provider
      value={{ projects, tasks, addProject, updateProject, deleteProject, addTask, updateTask, deleteTask }}
    >
      {children}
    </TaskBoardContext.Provider>
  );
}

export function useTaskBoard() {
  const context = useContext(TaskBoardContext);
  if (!context) throw new Error("useTaskBoard must be used inside TaskBoardProvider");
  return context;
}