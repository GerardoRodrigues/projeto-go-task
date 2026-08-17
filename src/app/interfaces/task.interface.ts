import { TaskStatus } from '../types/task-status.type';
import { ICommentTask } from './comment-task.interface';

export interface ITask {
  id: string;
  name: string;
  description: string;
  comments: ICommentTask[];
  status: TaskStatus;
}
