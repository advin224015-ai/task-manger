"use client"

import type { Task } from "@/app/page"

interface TaskStatsProps {
  tasks: Task[]
}

export default function TaskStats({ tasks }: TaskStatsProps) {
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((t) => t.status === "completed").length
  const pendingTasks = tasks.filter((t) => t.status === "pending").length
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-600 text-sm font-medium mb-1">Total Tasks</p>
        <p className="text-3xl font-bold text-gray-900">{totalTasks}</p>
      </div>
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-600 text-sm font-medium mb-1">Pending</p>
        <p className="text-3xl font-bold text-blue-600">{pendingTasks}</p>
      </div>
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-600 text-sm font-medium mb-1">Completed</p>
        <p className="text-3xl font-bold text-green-600">{completedTasks}</p>
      </div>
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-600 text-sm font-medium mb-1">Completion Rate</p>
        <p className="text-3xl font-bold text-indigo-600">{completionRate}%</p>
      </div>
    </div>
  )
}
