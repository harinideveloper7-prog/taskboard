import { Suspense } from "react";
import ProjectBoardView from "@/components/tasks/ProjectBoardView";

async function BoardLoader({ params }) {
  const { id } = await params;
  return <ProjectBoardView projectId={id} />;
}

export default function ProjectBoardPage({ params }) {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-zinc-500">Loading board...</div>}>
      <BoardLoader params={params} />
    </Suspense>
  );
}