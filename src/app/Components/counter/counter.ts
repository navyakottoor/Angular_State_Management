import { AsyncPipe, CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { decrement, increment, reset } from '../../state_management/actions/counter.actions';

@Component({
  selector: 'app-counter',
  imports: [AsyncPipe, CommonModule],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  count$: Observable<number> | undefined;
  constructor(private store: Store) {
    this.count$ = store.select((fullStore: any) => fullStore.counterReducer); //This is selector and we want only the data of a prticular reducer
    console.log(this.count$);
  }

  reset() {
    this.store.dispatch(reset());
  }
  decrement() {
    this.store.dispatch(decrement());
  }
  increment() {
    let actionObject = increment();
    this.store.dispatch(actionObject);
  }
}
