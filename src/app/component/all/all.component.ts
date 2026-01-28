import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { PipeService } from 'src/app/services/pipe.service';

@Component({
  selector: 'app-all',
  templateUrl: './all.component.html',
  styleUrls: ['./all.component.scss']
})
export class AllComponent implements OnInit {

  @ViewChild('userForm') userForm!: NgForm
  constructor(private _all: PipeService) { }

  evenArr: string[] = []
  oddArr: string[] = []
  threeArr: string[] = []
  fiveArr: string[] = []

  ngOnInit(): void {
    this.even()
    this.odd()
    this.threee()
    this.five()
  }

  even() {
    this._all.even.subscribe(res => {
      this.evenArr.push(res)
    })
  }

  odd() {
    this._all.odd.subscribe(res => {
      this.oddArr.push(res)
    })
  }

  threee() {
    this._all.Three.subscribe(res => {
      this.threeArr.push(res)
    })
  }

  five() {
    this._all.five.subscribe(res => {
      this.fiveArr.push(res)
    })
  }

  onAdd() {
    if (this.userForm.valid) {
      const obj = {
        ...this.userForm.value
      };
      this._all.setData(obj.user)
      this.userForm.reset();
    }
  }

}
