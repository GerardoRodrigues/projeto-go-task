import { Component, inject } from '@angular/core';
import { ModalControllerService } from '../../services/modal-controller/modal-controller.service';
import { TaskService } from '../../services/task/task.service';

@Component({
  selector: 'app-welcome-section',
  imports: [],
  templateUrl: './welcome-section.component.html',
  styleUrl: './welcome-section.component.css',
})
export class WelcomeSectionComponent {
  private readonly _modalControllerService = inject(ModalControllerService);
  private readonly _taskService = inject(TaskService);

  openNewTaskModal() {
    const dialogRef = this._modalControllerService.openNewTaskModal();

    dialogRef.closed.subscribe((result) => {
      if (result) {
        this._taskService.addNewTask(result);
      }
    });
  }
}
