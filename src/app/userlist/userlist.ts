import { Component } from '@angular/core';
import { Ggg } from '../ggg';

@Component({
  selector: 'app-userlist',
  standalone: false,
  templateUrl: './userlist.html',
  styleUrl: './userlist.css'
})
export class Userlist {
users:any[]=[]
 constructor(private userService: Ggg) {
    
    this.users = this.userService.users;
  }
   onUserAdded(user: any): void {
    // 5. It tells the service to add the user.
    this.userService.addUser(user);
  }
   onUserRemoved(index: number): void {
    this.userService.removeUser(index);
  }

}
