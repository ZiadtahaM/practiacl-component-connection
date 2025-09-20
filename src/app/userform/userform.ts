import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ggg } from '../ggg';

@Component({
  selector: 'app-userform',
  standalone: false,
  templateUrl: './userform.html',
  styleUrl: './userform.css'
})
export class Userform {

  constructor(public ggg:Ggg){
    console.log(this.ggg.fristname)
    console.log(this.ggg.getfullnam('ziad','taha'))
  }
  @Output() userdata=new EventEmitter() 
data={
  name:'',
  email:'',
  phone:'',
}
 handleevent(): void {
    this.userdata.emit({ ...this.data });
    this.data = { name: '', email: '', phone: '' };
  }
}
