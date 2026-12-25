export const INITIAL_PROJECTS = [
    {
      id: "proj-1",
      name: "Website Redesign",
      description: "Refresh the marketing site with an ultra-minimal zinc design system and faster loads.",
      createdAt: "2026-12-01",
    },
    {
      id: "proj-2",
      name: "Mobile App Launch",
      description: "Prepare iOS and Android beta builds, refine onboarding screens, and coordinate launch assets.",
      createdAt: "2026-12-08",
    },
    {
      id: "proj-3",
      name: "Q1 Product Roadmap",
      description: "Consolidate customer interviews, prioritize sprint milestones, and align deliverables.",
      createdAt: "2026-12-14",
    },
  ];
  
  export const INITIAL_TASKS = [
    { id: "task-1", projectId: "proj-1", title: "Audit typography and zinc color tokens", description: "Verify contrast ratios across zinc-50 surfaces and badges.", priority: "High", status: "Completed", dueDate: "2026-12-18" },
    { id: "task-2", projectId: "proj-1", title: "Build responsive navigation drawer", description: "Implement fixed 240px sidebar and mobile Sheet menu.", priority: "High", status: "In Progress", dueDate: "2026-12-24" },
    { id: "task-3", projectId: "proj-1", title: "Optimize hero assets and code splitting", description: "Lazy-load dialog modals with next/dynamic.", priority: "Medium", status: "To Do", dueDate: "2026-12-29" },
    { id: "task-4", projectId: "proj-1", title: "Write Vitest tests for filters", description: "Cover real-time title search and status/priority filters.", priority: "Low", status: "Completed", dueDate: "2026-12-20" },
    { id: "task-5", projectId: "proj-2", title: "Finalize onboarding flow prototypes", description: "Review 3-step welcome screens and empty-state copy.", priority: "Medium", status: "In Progress", dueDate: "2026-12-26" },
    { id: "task-6", projectId: "proj-2", title: "Set up TestFlight beta distribution", description: "Invite early testers and collect first-week feedback.", priority: "High", status: "To Do", dueDate: "2027-01-04" },
    { id: "task-7", projectId: "proj-3", title: "Synthesize 12 user interview notes", description: "Group recurring pain points into actionable Q1 themes.", priority: "Medium", status: "Completed", dueDate: "2026-12-19" },
    { id: "task-8", projectId: "proj-3", title: "Draft Q1 sprint capacity plan", description: "Estimate frontend and QA bandwidth for Q1 milestones.", priority: "Low", status: "To Do", dueDate: "2027-01-08" },
  ];