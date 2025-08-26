import { Component, Input } from '@angular/core';
import { UserService } from '../user.service';
import { User } from '../user.model'; //  import interface

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html'
})
export class UserFormComponent {
  @Input() user: User = { name: '', email: '', age: null }; //  use correct type
  @Input() isEdit = false;

  constructor(private userService: UserService) {}

  onSubmit() {
    if (this.isEdit && this.user._id) {
      this.userService.updateUser(this.user._id, this.user).subscribe(() => alert('User updated'));
      console.log(this.user);

    } else {
      this.userService.createUser(this.user).subscribe(() => alert('User created'));
    }

    // Reset form after submit
    this.user = { name: '', email: '', age: null };
    this.isEdit = false;
  }
}
