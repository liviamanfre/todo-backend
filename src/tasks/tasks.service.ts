import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './task.interface';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  getAllTasks(): Task[] {
    return this.tasks;
  }

  getTaskById(id: string): Task {
    const task = this.tasks.find(t => t.id === id);
    if (!task) throw new NotFoundException(`Tarefa com ID ${id} não encontrada`);
    return task;
  }

  createTask(title: string, description: string): Task {
    const task: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description,
      status: 'PENDING',
    };
    this.tasks.push(task);
    return task;
  }

  updateTask(id: string, title?: string, description?: string, status?: 'PENDING' | 'DONE'): Task {
    const task = this.getTaskById(id);
    if (title) task.title = title;
    if (description) task.description = description;
    if (status) task.status = status;
    return task;
  }

  deleteTask(id: string): void {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) throw new NotFoundException(`Tarefa com ID ${id} não encontrada`);
    this.tasks.splice(index, 1);
  }
}
