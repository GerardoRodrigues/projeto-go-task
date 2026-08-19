import { Component, inject } from '@angular/core';

import {
  CdkDragDrop,
  moveItemInArray,
  transferArrayItem,
  CdkDrag,
  CdkDropList,
} from '@angular/cdk/drag-drop';
import { ITask } from '../../../../domain/tasks/interfaces/task.interface';
import { AsyncPipe } from '@angular/common';
import { TaskStatus } from '../../../../domain/tasks/types/task-status.type';
import { TaskStatusEnum } from '../../../../domain/tasks/enums/task-status.enum';
import { TaskCardComponent } from '../task-card/task-card.component';
import { TaskService } from '../../../../core/services/task/task.service';

@Component({
  selector: 'app-task-list-section',
  imports: [TaskCardComponent, CdkDropList, CdkDrag, AsyncPipe],
  templateUrl: './task-list-section.component.html',
  styleUrl: './task-list-section.component.css',
})
export class TaskListSectionComponent {
  readonly _taskService = inject(TaskService);

  onCardDrop(event: CdkDragDrop<ITask[]>) {
    this.moveCardToColumn(event);

    const taskId = event.item.data.id;
    const taskStatusCurrent = event.item.data.status;
    const droppedColumn = event.container.id;

    this.updateTaskStatus(taskId, taskStatusCurrent, droppedColumn);
  }

  private updateTaskStatus(
    taskId: string,
    taskStatusCurrent: TaskStatus,
    droppedColumn: string,
  ) {
    let taskNewStatus: TaskStatus;

    switch (droppedColumn) {
      case 'to-do-column':
        taskNewStatus = TaskStatusEnum.TODO;
        break;
      case 'doing-column':
        taskNewStatus = TaskStatusEnum.DOING;
        break;
      case 'done-column':
        taskNewStatus = TaskStatusEnum.DONE;
        break;
      default:
        throw Error('Coluna inválida');
    }

    this._taskService.updateTaskStatus(
      taskId,
      taskStatusCurrent,
      taskNewStatus,
    );
  }

  private moveCardToColumn(event: CdkDragDrop<ITask[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
    }
  }
}
