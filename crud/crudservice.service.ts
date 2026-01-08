import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CrudserviceService {

  constructor(private service:HttpClient) {}
  
    send(data:any){
      return(this.service.post('http://localhost:3000/users' ,data))
    }

    get(){
      return(this.service.get('http://localhost:3000/users'))
    }
    edit(id: any, data: any) {
  return this.service.put(`http://localhost:3000/users/${id}`, data);
}

    // edit(id:any,data:any){
    //   return(this.service.put('http://localhost:3000/users/',data))
    // }
    del(id:any){
      return(this.service.delete(`http://localhost:3000/users/${id}`))
    }
   
}
