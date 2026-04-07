import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import WorkoutList from "./WorkoutList";

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) redirect("/");

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Workout Dashboard</h1>
      <WorkoutList />
    </main>
  );
}
