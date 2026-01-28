import { Component, OnInit } from '@angular/core';
import { PipeService } from 'src/app/services/pipe.service';

@Component({
  selector: 'app-one',
  templateUrl: './one.component.html',
  styleUrls: ['./one.component.scss']
})
export class OneComponent implements OnInit {

  firstVal!: string

  constructor(private _all: PipeService) { }

  ngOnInit(): void {
    this._all.userName$.subscribe(res => {
      this.firstVal = res
    })
  }

}
