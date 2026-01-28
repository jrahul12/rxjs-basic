import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Itodo } from '../model/todo';

@Injectable({
  providedIn: 'root'
})
export class TodosService {

  BASE_URL: string = environment.BASE_URL
  TODOS_URL: string = `${this.BASE_URL}/todos`

  constructor(private _http: HttpClient) { }

  fetchAll(): Observable<Itodo[]> {
    return this._http.get<Itodo[]>(this.TODOS_URL)
  }


  fetchAllTodos(): Observable<Itodo[]> {
    return this._http.get<Itodo[]>(this.TODOS_URL)
  }

  todoComplete(): Observable<Itodo[]> {
    return this.fetchAllTodos().pipe(
      map(arr => arr.filter(todo => todo.completed))
    )
  }
  todoInComplete(): Observable<Itodo[]> {
    return this.fetchAllTodos().pipe(
      map(arr => arr.filter(todo => !todo.completed))
    )
  }
}
