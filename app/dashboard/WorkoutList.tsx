"use client";

import { useEffect, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { CalendarIcon } from "lucide-react";

type WorkoutSet = {
  id: number;
  setNumber: number;
  reps: number | null;
  weightKg: string | null;
};

type WorkoutExercise = {
  id: number;
  name: string;
  order: number;
  sets: WorkoutSet[];
};

type Workout = {
  id: number;
  name: string | null;
  startedAt: string;
  completedAt: string | null;
  exercises: WorkoutExercise[];
};

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function toDateString(date: Date): string {
  // YYYY-MM-DD in local time
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function WorkoutList() {
  const [date, setDate] = useState<Date>(new Date());
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/workouts?date=${toDateString(date)}`)
      .then((r) => r.json())
      .then((data) => {
        setWorkouts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [date]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="gap-2">
              <CalendarIcon size={16} />
              {formatDate(date)}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={(d) => {
                if (d) {
                  setDate(d);
                  setOpen(false);
                }
              }}
              disabled={{ after: new Date() }}
            />
          </PopoverContent>
        </Popover>
      </div>

      {loading ? (
        <p className="text-muted-foreground">Loading workouts…</p>
      ) : workouts.length === 0 ? (
        <p className="text-muted-foreground">No workouts logged for this date.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {workouts.map((workout) => (
            <div key={workout.id} className="border rounded-lg p-4 flex flex-col gap-4">
              <div>
                <h2 className="text-lg font-semibold">
                  {workout.name ?? "Untitled Workout"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {new Date(workout.startedAt).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  {workout.completedAt &&
                    ` – ${new Date(workout.completedAt).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}`}
                </p>
              </div>

              {workout.exercises.length === 0 ? (
                <p className="text-sm text-muted-foreground">No exercises recorded.</p>
              ) : (
                <div className="flex flex-col gap-4">
                  {workout.exercises.map((exercise) => (
                    <div key={exercise.id}>
                      <h3 className="font-medium mb-2">{exercise.name}</h3>
                      {exercise.sets.length === 0 ? (
                        <p className="text-sm text-muted-foreground">No sets recorded.</p>
                      ) : (
                        <table className="text-sm w-full">
                          <thead>
                            <tr className="text-left text-muted-foreground border-b">
                              <th className="pb-1 pr-6">Set</th>
                              <th className="pb-1 pr-6">Reps</th>
                              <th className="pb-1">Weight (kg)</th>
                            </tr>
                          </thead>
                          <tbody>
                            {exercise.sets.map((set) => (
                              <tr key={set.id} className="border-b last:border-0">
                                <td className="py-1 pr-6">{set.setNumber}</td>
                                <td className="py-1 pr-6">{set.reps ?? "—"}</td>
                                <td className="py-1">{set.weightKg ?? "—"}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
