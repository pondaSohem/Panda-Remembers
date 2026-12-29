import type { Task, TaskFormData } from '../types/tasks';

const TASKS_URL = `${import.meta.env.BASE_URL}data/tasks.json`;

function wait(ms: number): Promise<void>
{
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchTasks(): Promise<Task[]>
{
  await wait(600);
  let response: Response;
  try
  {
    response = await fetch(TASKS_URL);
  }
  catch
  {
    throw new Error('Could not reach the task list. Check your connection');
  }
  if (!response.ok)
  {
    throw new Error(`Could not load your tasks (error ${response.status}).`);
  }
  try
  {
    return (await response.json()) as Task[];
  }
  catch
  {
    throw new Error('The task list is not in in the right format');
  }
}

export async function createTask(data: TaskFormData): Promise<Task>
{
  await wait(400);
  return { id: Date.now(), ...data };
}

export async function updateTask(task: Task): Promise<Task>
{
  await wait(400);
  return task;
}

export async function deleteTask(id: number): Promise<number>
{
  await wait(400);
  return id;
}
