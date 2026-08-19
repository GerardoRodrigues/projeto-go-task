import { Injectable } from '@angular/core';
import { BehaviorSubject, map, tap } from 'rxjs';
import { ITask } from '../../../domain/tasks/interfaces/task.interface';
import { TaskStatusEnum } from '../../../domain/tasks/enums/task-status.enum';
import { ITaskFormControls } from '../../interfaces/task-form-controls.interface';
import { generateUniqueIdWithTimestamp } from '../../../shared/utils/generate-unique-id-with-timestamp';
import { TaskStatus } from '../../../domain/tasks/types/task-status.type';
import { ICommentTask } from '../../../domain/tasks/interfaces/comment-task.interface';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private todoTasks$ = new BehaviorSubject<ITask[]>(
    this.getTasksFromLocalStorage(TaskStatusEnum.TODO),
  );
  readonly todoTasks = this.todoTasks$.asObservable().pipe(
    map((tasks) => structuredClone(tasks)),
    tap((tasks) => this.saveTasksOnLocalStorage(TaskStatusEnum.TODO, tasks)),
  );

  private doingTasks$ = new BehaviorSubject<ITask[]>(
    this.getTasksFromLocalStorage(TaskStatusEnum.DOING),
  );
  readonly doingTasks = this.doingTasks$.asObservable().pipe(
    map((tasks) => structuredClone(tasks)),
    tap((tasks) => this.saveTasksOnLocalStorage(TaskStatusEnum.DOING, tasks)),
  );

  private doneTasks$ = new BehaviorSubject<ITask[]>(
    this.getTasksFromLocalStorage(TaskStatusEnum.DONE),
  );
  readonly doneTasks = this.doneTasks$.asObservable().pipe(
    map((tasks) => structuredClone(tasks)),
    tap((tasks) => this.saveTasksOnLocalStorage(TaskStatusEnum.DONE, tasks)),
  );

  constructor() {}

  addNewTask(task: ITaskFormControls) {
    const newTask: ITask = {
      id: generateUniqueIdWithTimestamp(),
      ...task,
      comments: [],
      status: TaskStatusEnum.TODO,
    };

    const currentList = this.todoTasks$.value;

    this.todoTasks$.next([...currentList, newTask]);
  }

  updateTaskStatus(
    id: string,
    currentStatus: TaskStatus,
    newStatus: TaskStatus,
  ) {
    const currentTaskList = this.getTaskListByStatus(currentStatus);
    const nextTaskList = this.getTaskListByStatus(newStatus);
    const task = currentTaskList.value.find((task) => task.id === id);

    if (currentTaskList) {
      task!.status = newStatus;

      const currentTaskListWithoutTask = currentTaskList.value.filter(
        (task) => task.id !== id,
      );
      currentTaskList.next([...currentTaskListWithoutTask]);

      nextTaskList.next([...nextTaskList.value, task!]);
    }
  }

  updateTaskNameAndDescription(
    id: string,
    status: TaskStatus,
    task: ITaskFormControls,
  ) {
    const currentTaskList = this.getTaskListByStatus(status);
    const taskIndex = currentTaskList.value.findIndex((task) => task.id === id);

    if (taskIndex > -1) {
      const updatedList = [...currentTaskList.value];

      updatedList[taskIndex] = {
        ...updatedList[taskIndex],
        ...task,
      };

      currentTaskList.next(updatedList);
    }
  }

  updatedTaskComments(
    id: string,
    status: TaskStatus,
    newComments: ICommentTask[],
  ) {
    const currentTaskList = this.getTaskListByStatus(status);
    const taskIndex = currentTaskList.value.findIndex((task) => task.id === id);

    if (taskIndex > -1) {
      const updatedList = [...currentTaskList.value];

      updatedList[taskIndex] = {
        ...updatedList[taskIndex],
        comments: [...newComments],
      };

      currentTaskList.next(updatedList);
    }
  }

  deleteTask(id: string, status: TaskStatus) {
    const currentTaskList = this.getTaskListByStatus(status);

    const newTaskList = currentTaskList.value.filter((task) => task.id !== id);

    currentTaskList.next(newTaskList);
  }

  private saveTasksOnLocalStorage(key: string, tasks: ITask[]) {
    try {
      localStorage.setItem(key, JSON.stringify(tasks));
    } catch (error) {
      console.error('Erro ao salvar tarefas no localStorage', error);
    }
  }

  private getTasksFromLocalStorage(key: string): ITask[] {
    try {
      const tasks = localStorage.getItem(key);
      return tasks ? JSON.parse(tasks) : [];
    } catch (error) {
      console.error('Erro ao carregar tarefas do localStorage', error);
      return [];
    }
  }

  private getTaskListByStatus(status: TaskStatus) {
    switch (status) {
      case TaskStatusEnum.TODO:
        return this.todoTasks$;
      case TaskStatusEnum.DOING:
        return this.doingTasks$;
      case TaskStatusEnum.DONE:
        return this.doneTasks$;
    }
  }
}
