import { Injectable } from '@angular/core';
import { filter, map, Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PipeService {

  constructor() { }

  of1$: Observable<number> = of(
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    21, 22, 23, 24, 25, 26, 27, 28, 29, 30
  );

  even = this.of1$.pipe(
    filter(num => num % 2 === 0),
    map(res => {
      return `Even Number is ${res}`
    })
  )

  odd = this.of1$.pipe(
    filter(num => num % 2 !== 0),
    map(res => {
      return `odd number is ${res}`
    })
  )

  Three = this.of1$.pipe(
    filter(num => num % 3 === 0 && num % 5 === 0),
    map(res => {
      return `number is divisible by 3 & 5 == ${res}`
    })
  )

  five = this.of1$.pipe(
    filter(num => num % 5 === 0),
    map(res => {
      return `number is divisible by 5= ${res}`
    })
  )


  user$: Subject<string> = new Subject<string>()
  userName$: Observable<string> = this.user$.asObservable()

  setData(val: string) {
    this.user$.next(val)
  }
}
