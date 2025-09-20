import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Ggg {
   public users: any[] = [];
     addUser(user: any) {
    this.users.push(user);
  }
  removeUser(index: number) {
    this.users.splice(index, 1);
  }
  fristname="ziad"
  getfullnam(first:string,second:string){
    return `${first}${second }`
  }
}
