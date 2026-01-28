import { Component, OnInit } from '@angular/core';
import { PipeService } from 'src/app/services/pipe.service';

@Component({
  selector: 'app-three',
  templateUrl: './three.component.html',
  styleUrls: ['./three.component.scss']
})
export class ThreeComponent implements OnInit {

  threeVal!: string
  constructor(private _all: PipeService) { }

  ngOnInit(): void {
    this._all.userName$.subscribe(res => {
      this.threeVal = res
    })
  }

}
