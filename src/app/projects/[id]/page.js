import ProjectBoardView from "@/components/tasks/ProjectBoardView";

export default async function ProjectBoardPage({ params }) {
  const { id } = await params;
  return <ProjectBoardView projectId={id} />;
}