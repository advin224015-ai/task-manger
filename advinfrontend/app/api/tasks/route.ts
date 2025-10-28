import { type NextRequest, NextResponse } from "next/server"
import { taskStore } from "@/lib/task-store"

export async function GET() {
  return NextResponse.json(taskStore.getTasks())
}

export async function POST(request: NextRequest) {
  try {
    const { title, description } = await request.json()

    if (!title || !title.trim()) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 })
    }

    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description || "",
      status: "pending" as const,
      createdAt: new Date().toISOString(),
    }

    const task = taskStore.addTask(newTask)
    return NextResponse.json(task, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create task" }, { status: 500 })
  }
}
