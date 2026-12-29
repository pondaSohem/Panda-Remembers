export type Priority = 'low' | 'medium' | 'high';
export type TaskStatus = 'todo' | 'doing' | 'done';

export interface Task
{
  id: number;
  title: string;
  description?: string;
  category?: string;
  priority: Priority;
  status: TaskStatus;
  dueDate?: string; // xxxx-xx-xx || y-m-d
  allocateTime?: number;
}

export type TaskFormData = Omit<Task, 'id'>;

export interface TaskFormValues
{
  title: string;
  description: string;
  category: string;
  priority: Priority;
  status: TaskStatus;
  dueDate: string;
  allocateTime: number;
}
