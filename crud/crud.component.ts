import { Component } from '@angular/core';
import { ServiceService } from '../../src/app/service.service';
import { HttpClient } from '@angular/common/http';

import { CrudserviceService } from '../../src/app/crudservice.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';


@Component({
  selector: 'app-crud',
  templateUrl: './crud.component.html',
  styleUrls: ['./crud.component.css']
})
export class CrudComponent {
  myForms!: FormGroup;
  data:any;
  isEditId=false;
  CurrentId:any;

  constructor(private form: FormBuilder,private service:CrudserviceService) {
    this.myForms = this.form.group({
      Ename:[''],
      Epost:[''],
      Esalary:[''],
      Eaddress:['']
     
    })
   
}
 save(){
  if (this.isEditId) {
    this.update();
    return;
  }
  debugger
      

      this.service.send(this.myForms.value).subscribe(()=>{
        this.getData()
        this.myForms.reset()

      })
    }

    getData(){
      debugger
     

      this.service.get().subscribe((response)=>{
        this.data=response
      })
    }

    edit(value:any){
      debugger
      this.isEditId=true;
      this.CurrentId=value.id;
      this.myForms.patchValue({
        Ename:value.Ename,
        Epost:value.Epost,
        Esalary:value.Esalary,
        Eaddress:value.Eaddress

      })

    }
    update(){
      debugger
      this.service.edit(this.CurrentId,this.myForms.value).subscribe(()=>{
      this.getData()
      this.myForms.reset()
      this.isEditId=false;
      this.getData()

      })
      
    }

    del(id:any){
      debugger
      this.service.del(id).subscribe(()=>{
        this.getData()
      })
    }
}