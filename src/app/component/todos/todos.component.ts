import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/model/todo';
import { TodosService } from 'src/app/services/todos.service';

@Component({
  selector: 'app-todos',
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.scss']
})
export class TodosComponent implements OnInit {

  todosArr: Itodo[] = [];
  completedArr: Itodo[] = [];
  incompleteArr: Itodo[] = [];

  constructor(private _todo: TodosService) { }

  ngOnInit(): void {
    this.fetchAll();
    this.completed()
    this.incomplete()
  }

  fetchAll() {
    this._todo.fetchAll().subscribe(res => {
      console.log(res);
      this.todosArr = res;
    });
  }

  completed() {
    this._todo.todoComplete().subscribe(res => {
      this.completedArr = res
    })
  }

  incomplete() {
    this._todo.todoInComplete().subscribe(res => {
      this.incompleteArr = res
    })
  }

}

