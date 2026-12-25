import { Inter } from "next/font/google";
import "./globals.css";
import { TaskBoardProvider } from "@/context/TaskBoardContext";
import AppShell from "@/components/layout/AppShell";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "TaskBoard — Mini Project Management",
  description: "Organize projects, manage tasks, and track progress in one place.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-50 text-zinc-950 antialiased`}>
        <TaskBoardProvider>
          <AppShell>{children}</AppShell>
        </TaskBoardProvider>
      </body>
    </html>
  );
}