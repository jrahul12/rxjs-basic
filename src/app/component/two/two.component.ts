import { Component, OnInit } from '@angular/core';
import { PipeService } from 'src/app/services/pipe.service';

@Component({
  selector: 'app-two',
  templateUrl: './two.component.html',
  styleUrls: ['./two.component.scss']
})
export class TwoComponent implements OnInit {

  secondVal!: string
  constructor(private _all: PipeService) { }

  ngOnInit(): void {
    this._all.userName$.subscribe(res => {
      this.secondVal = res
    })
  }

}
