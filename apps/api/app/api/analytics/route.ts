import { authenticateAndRateLimit } from "@/lib/rateLimit";
import { prisma } from "@/lib/prisma";
import { TaskStatus, HabitFrequency, ProjectStatus, CaptureStatus } from "@prisma/client";
import { getUserLocalToday, addDaysToDateOnly } from "@/lib/dateUtils";
import { parseHabitDescription, isHabitScheduledOnDate } from "@/lib/habitSchedule";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { session, errorResponse } = await authenticateAndRateLimit("read");
    if (errorResponse) return errorResponse;
    const userId = session.user.id;

    const { searchParams } = new URL(req.url);
    const timeRange = searchParams.get("timeRange") || "7days";
    const timeZone =
      req.headers.get("x-timezone") ||
      searchParams.get("timezone") ||
      searchParams.get("timeZone") ||
      "UTC";

    // 1. Parallel fetch of core user entities
    const [areas, tasks, habits, habitLogs, unassignedCapturesCount, unassignedNotesCount] =
      await Promise.all([
        prisma.area.findMany({
          where: { userId, archivedAt: null },
          orderBy: { order: "asc" },
          include: {
            projects: {
              where: { userId, archivedAt: null },
              orderBy: { order: "asc" },
            },
          },
        }),
        prisma.task.findMany({
          where: { userId, archivedAt: null },
          include: {
            project: { select: { id: true, name: true, areaId: true } },
            subProject: {
              select: {
                id: true,
                name: true,
                project: { select: { id: true, name: true, areaId: true } },
              },
            },
          },
        }),
        prisma.habit.findMany({
          where: { userId, archivedAt: null },
        }),
        prisma.habitLog.findMany({
          where: { userId },
          select: { habitId: true, date: true, completedAt: true },
        }),
        prisma.capture.count({
          where: { userId, status: CaptureStatus.INBOX },
        }),
        prisma.note.count({
          where: {
            userId,
            archivedAt: null,
            areaId: null,
            projectId: null,
            subProjectId: null,
          },
        }),
      ]);

    // 2. Resolve derived hierarchy mappings for tasks
    // Decision 02 & 05: A task can be directly in an area, or inherit from project/subproject
    const resolvedTasks = tasks.map((t) => {
      const effectiveAreaId =
        t.areaId ||
        t.project?.areaId ||
        t.subProject?.project?.areaId ||
        null;
      const effectiveProjectId =
        t.projectId ||
        t.subProject?.project?.id ||
        null;
      return {
        ...t,
        effectiveAreaId,
        effectiveProjectId,
      };
    });

    // 3. Area Progress Calculation
    // Exclude CANCELLED tasks from both numerator and denominator (Decision 04)
    const defaultAreas = ["Work", "Personal", "Education", "Side Projects"];
    const areaProgress: Record<string, number> = {};

    // Initialize default areas
    for (const defaultAreaName of defaultAreas) {
      areaProgress[defaultAreaName] = 0;
    }

    // Compute progress for all active areas
    for (const area of areas) {
      const areaTasks = resolvedTasks.filter(
        (t) => t.effectiveAreaId === area.id && t.status !== TaskStatus.CANCELLED
      );
      if (areaTasks.length > 0) {
        const completed = areaTasks.filter((t) => t.status === TaskStatus.COMPLETED).length;
        areaProgress[area.name] = Math.round((completed / areaTasks.length) * 100);
      } else {
        areaProgress[area.name] = 0;
      }
    }

    // 4. Momentum Data & Trend Status
    // Days count: 7days -> 7, 14days -> 14, month -> 30, 3months -> 90
    const daysCount =
      timeRange === "7days"
        ? 7
        : timeRange === "14days"
        ? 14
        : timeRange === "month"
        ? 30
        : 90;

    const todayStr = getUserLocalToday(timeZone);

    // Formatter to map completedAt timestamp into user local YYYY-MM-DD
    let localDateFormatter: Intl.DateTimeFormat;
    try {
      localDateFormatter = new Intl.DateTimeFormat("en-CA", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
    } catch {
      localDateFormatter = new Intl.DateTimeFormat("en-CA", {
        timeZone: "UTC",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
    }

    // Map completed tasks by their local date string
    const completedCountsByDate = new Map<string, number>();
    for (const t of resolvedTasks) {
      if (t.status === TaskStatus.COMPLETED && t.completedAt) {
        const localDate = localDateFormatter.format(t.completedAt);
        completedCountsByDate.set(localDate, (completedCountsByDate.get(localDate) || 0) + 1);
      }
    }

    const momentumData: { dateStr: string; label: string; count: number }[] = [];
    for (let i = daysCount - 1; i >= 0; i--) {
      const dStr = addDaysToDateOnly(todayStr, -i);
      const [y, m, d] = dStr.split("-").map(Number);
      const dateUtc = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
      const label = dateUtc.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      });
      const count = completedCountsByDate.get(dStr) || 0;

      momentumData.push({
        dateStr: dStr,
        label,
        count,
      });
    }

    // Trend Status Calculation (4-branch classification matching AnalyticsView)
    const half = Math.floor(momentumData.length / 2);
    const firstHalf = momentumData.slice(0, half).reduce((sum, d) => sum + d.count, 0);
    const secondHalf = momentumData.slice(half).reduce((sum, d) => sum + d.count, 0);

    let trendText = "Stable";
    let trendColor = "text-neutral-500 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-800/30";

    if (secondHalf > firstHalf + 2) {
      trendText = "Improving";
      trendColor = "text-emerald-500 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20";
    } else if (secondHalf < firstHalf - 2) {
      trendText = "Slipping";
      trendColor = "text-rose-500 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/20";
    } else if (secondHalf > 0 && firstHalf === 0) {
      trendText = "Recovering";
      trendColor = "text-amber-500 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20";
    }

    // 5. Habit Consistency Heatmap
    // Aggregates HabitLog check-ins by date (YYYY-MM-DD)
    const habitHeatmap: Record<string, number> = {};
    for (const log of habitLogs) {
      habitHeatmap[log.date] = (habitHeatmap[log.date] || 0) + 1;
    }

    // 6. Unassigned Thoughts / Items
    // Captures (INBOX) + Tasks (no area, no project, no subproject) + Notes (unassigned)
    const unassignedTasksCount = resolvedTasks.filter(
      (t) => !t.areaId && !t.projectId && !t.subProjectId
    ).length;
    const unassignedCount = unassignedCapturesCount + unassignedTasksCount + unassignedNotesCount;

    // 7. This Week Metrics
    const past7DaysSet = new Set<string>();
    for (let i = 0; i < 7; i++) {
      past7DaysSet.add(addDaysToDateOnly(todayStr, -i));
    }

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const completedThisWeek = resolvedTasks.filter(
      (t) => t.status === TaskStatus.COMPLETED && t.completedAt && t.completedAt >= sevenDaysAgo
    ).length;

    const createdThisWeek = resolvedTasks.filter((t) => t.createdAt >= sevenDaysAgo).length;

    // Habit completion rate this week
    let totalScheduledHabits = 0;
    let completedHabitsCount = 0;

    // Per-habit set of logged dates inside the rolling 7-day window.
    const habitLoggedDaysInWindow = new Map<string, Set<string>>();
    for (const log of habitLogs) {
      if (!past7DaysSet.has(log.date)) continue;
      let dates = habitLoggedDaysInWindow.get(log.habitId);
      if (!dates) {
        dates = new Set<string>();
        habitLoggedDaysInWindow.set(log.habitId, dates);
      }
      dates.add(log.date);
    }

    for (const habit of habits) {
      const loggedDates = habitLoggedDaysInWindow.get(habit.id) ?? new Set<string>();

      // Selected-weekday habits count only the scheduled days that fall inside
      // the rolling window. Logs on rest days never satisfy a scheduled day.
      const parsedDescription = parseHabitDescription(habit.description);
      const weekdays =
        habit.frequency === HabitFrequency.WEEKLY &&
        Array.isArray(parsedDescription.weekdays) &&
        parsedDescription.weekdays.length > 0
          ? parsedDescription.weekdays
          : null;

      if (weekdays) {
        let scheduledDays = 0;
        let completedScheduledDays = 0;
        const startDate = getUserLocalToday(timeZone, habit.startDate);
        for (const dateStr of past7DaysSet) {
          if (dateStr < startDate || !isHabitScheduledOnDate(weekdays, dateStr)) continue;
          scheduledDays++;
          if (loggedDates.has(dateStr)) completedScheduledDays++;
        }
        totalScheduledHabits += scheduledDays;
        completedHabitsCount += Math.min(completedScheduledDays, scheduledDays);
      } else if (habit.frequency === HabitFrequency.DAILY) {
        totalScheduledHabits += 7;
        completedHabitsCount += Math.min(loggedDates.size, 7);
      } else {
        const target = habit.targetDaysPerWeek || 3;
        totalScheduledHabits += target;
        completedHabitsCount += Math.min(loggedDates.size, target);
      }
    }

    const habitCompletionRate =
      totalScheduledHabits > 0
        ? Math.round((completedHabitsCount / totalScheduledHabits) * 100)
        : 0;

    // 8. Active Projects Progress
    const allProjects = areas.flatMap((a) => a.projects);
    const areaNameById = new Map(areas.map((a) => [a.id, a.name] as const));
    const activeProjectsList: {
      id: string;
      name: string;
      pct: number;
      total: number;
      hasTasks: boolean;
      openTasks: number;
      areaName: string | null;
    }[] = [];

    const nonCancelledTasksByProject = new Map<string, typeof resolvedTasks>();
    for (const t of resolvedTasks) {
      if (t.status === TaskStatus.CANCELLED) continue;
      const projectId = t.effectiveProjectId;
      if (!projectId) continue;
      const bucket = nonCancelledTasksByProject.get(projectId);
      if (bucket) bucket.push(t);
      else nonCancelledTasksByProject.set(projectId, [t]);
    }

    const activeProjects = allProjects.filter((p) => p.status === ProjectStatus.ACTIVE);
    for (const proj of activeProjects) {
      const projTasks = nonCancelledTasksByProject.get(proj.id) ?? [];
      const completed = projTasks.filter((t) => t.status === TaskStatus.COMPLETED).length;
      const openTasks = projTasks.filter(
        (t) => t.status === TaskStatus.TODO || t.status === TaskStatus.IN_PROGRESS
      ).length;
      // An empty Project is a distinct "no tasks yet" state, not a 0% failure.
      const pct = projTasks.length > 0 ? Math.round((completed / projTasks.length) * 100) : 0;
      activeProjectsList.push({
        id: proj.id,
        name: proj.name,
        pct,
        total: projTasks.length,
        hasTasks: projTasks.length > 0,
        openTasks,
        areaName: areaNameById.get(proj.areaId) ?? null,
      });
    }

    // 9. Attention Required (data-driven dormancy)
    // Historical Analytics used a 7-day Project threshold. We keep that as the
    // single cold threshold and derive the real age from persisted activity:
    // the newest of the Project's own updatedAt and its non-cancelled tasks'
    // updatedAt. Zero progress alone is never treated as inactivity.
    const COLD_THRESHOLD_DAYS = 7;
    const DAY_MS = 24 * 60 * 60 * 1000;
    const nowMs = Date.now();

    const attentionAlerts: {
      type: string;
      title: string;
      desc: string;
      days: number;
      area: string;
      key: string;
    }[] = [];

    for (const proj of activeProjects) {
      const projTasks = nonCancelledTasksByProject.get(proj.id) ?? [];
      const openTasks = projTasks.filter(
        (t) => t.status === TaskStatus.TODO || t.status === TaskStatus.IN_PROGRESS
      );
      // Only Projects with real open work can be "cold".
      if (openTasks.length === 0) continue;

      // A freshly created Project is still ramping up, not dormant.
      const ageMs = nowMs - proj.createdAt.getTime();
      if (ageMs < COLD_THRESHOLD_DAYS * DAY_MS) continue;

      let lastActivityMs = proj.updatedAt.getTime();
      for (const t of projTasks) {
        if (t.updatedAt.getTime() > lastActivityMs) lastActivityMs = t.updatedAt.getTime();
      }
      const idleDays = Math.floor((nowMs - lastActivityMs) / DAY_MS);
      if (idleDays < COLD_THRESHOLD_DAYS) continue;

      attentionAlerts.push({
        type: "Inactive Project",
        title: proj.name,
        desc: `${openTasks.length} open task${openTasks.length === 1 ? "" : "s"} untouched for ${idleDays} day${idleDays === 1 ? "" : "s"}`,
        days: idleDays,
        area: areaNameById.get(proj.areaId) ?? "Unassigned",
        key: `project:${proj.id}`,
      });
    }

    // Factual habit dormancy: time since the last real check-in, no inferred
    // "broken streak" explanation. Uses the Habit's own Area name.
    const latestLogDateByHabit = new Map<string, string>();
    for (const log of habitLogs) {
      const prev = latestLogDateByHabit.get(log.habitId);
      if (!prev || log.date > prev) latestLogDateByHabit.set(log.habitId, log.date);
    }
      const todayMs = Date.parse(`${todayStr}T00:00:00Z`);
    for (const habit of habits) {
      const lastLogDate = latestLogDateByHabit.get(habit.id);
      if (!lastLogDate) continue;
      const lastLogMs = Date.parse(`${lastLogDate}T00:00:00Z`);
      if (Number.isNaN(lastLogMs)) continue;
      const daysSince = Math.floor((todayMs - lastLogMs) / DAY_MS);
      if (daysSince < COLD_THRESHOLD_DAYS) continue;
      attentionAlerts.push({
        type: "Missed Habit",
        title: habit.name,
        desc: `${daysSince} day${daysSince === 1 ? "" : "s"} since last check-in`,
        days: daysSince,
        area: habit.areaId ? areaNameById.get(habit.areaId) ?? "Unassigned" : "Unassigned",
        key: `habit:${habit.id}`,
      });
    }

    attentionAlerts.sort((a, b) => b.days - a.days || a.title.localeCompare(b.title));

    // 10. Next Week suggestions
    // Deterministic, grounded in actual open work. Stuck and cold attention
    // cases share a dedupe key so one Project never yields two suggestions.
    const nextWeekSuggestions: { action: string; item: string; key: string }[] = [];
    const suggestedKeys = new Set<string>();

    const stuckCandidates = activeProjectsList
      .filter((p) => p.hasTasks && p.openTasks > 0 && p.pct < 100)
      .sort((a, b) => a.pct - b.pct || a.name.localeCompare(b.name));
    const stuck = stuckCandidates[0] ?? null;

    if (stuck) {
      nextWeekSuggestions.push({
        action: "Resume Project",
        item: `Continue ${stuck.name} — ${stuck.openTasks} open task${stuck.openTasks === 1 ? "" : "s"} remaining`,
        key: `project:${stuck.id}`,
      });
      suggestedKeys.add(`project:${stuck.id}`);
    }

    for (const alert of attentionAlerts) {
      if (alert.type !== "Inactive Project") continue;
      if (suggestedKeys.has(alert.key)) continue;
      nextWeekSuggestions.push({
        action: "Revisit Cold Project",
        item: `Review ${alert.title} — ${alert.days} days since last activity`,
        key: alert.key,
      });
      suggestedKeys.add(alert.key);
    }

    for (const alert of attentionAlerts) {
      if (alert.type !== "Missed Habit") continue;
      if (suggestedKeys.has(alert.key)) continue;
      nextWeekSuggestions.push({
        action: "Restart Habit",
        item: `Check in on ${alert.title} — ${alert.days} days since last check-in`,
        key: alert.key,
      });
      suggestedKeys.add(alert.key);
    }

    if (unassignedCount > 8) {
      nextWeekSuggestions.push({
        action: "Organize Inbox",
        item: `Review and file ${unassignedCount} unassigned thoughts`,
        key: "inbox",
      });
    }

    return NextResponse.json({
      areaProgress,
      momentumData,
      trendStatus: { text: trendText, color: trendColor },
      habitHeatmap,
      unassignedCount,
      thisWeekMetrics: {
        completedThisWeek,
        createdThisWeek,
        habitCompletionRate,
        activeProjectsCount: activeProjects.length,
      },
      activeProjects: activeProjectsList,
      attentionAlerts,
      nextWeekSuggestions: nextWeekSuggestions.slice(0, 4),
    });
  } catch (error) {
    console.error("Unhandled API error", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
