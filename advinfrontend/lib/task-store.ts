export interface Task {
  id: string
  title: string
  description: string
  status: "pending" | "completed"
  createdAt: string
}

class TaskStore {
  private tasks: Task[] = []

  getTasks(): Task[] {
    return this.tasks
  }

  addTask(task: Task): Task {
    this.tasks.unshift(task)
    return task
  }

  updateTask(id: string, updates: Partial<Task>): Task | null {
    const index = this.tasks.findIndex((t) => t.id === id)
    if (index === -1) return null
    this.tasks[index] = { ...this.tasks[index], ...updates }
    return this.tasks[index]
  }

  deleteTask(id: string): boolean {
    const initialLength = this.tasks.length
    this.tasks = this.tasks.filter((t) => t.id !== id)
    return this.tasks.length < initialLength
  }
}

export const taskStore = new TaskStore()
