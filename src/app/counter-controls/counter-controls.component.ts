import { Component } from '@angular/core';

import { Store } from '@ngrx/store';
// import { IncrementAction } from '../store/counter.action';
import { decrement, increment } from '../store/counter.action';

@Component({
  selector: 'app-counter-controls',
  templateUrl: './counter-controls.component.html',
  styleUrls: ['./counter-controls.component.css'],
})
export class CounterControlsComponent {
  constructor(private store: Store) {}

  increment() {
    this.store.dispatch(increment({ value: 3 }));
    // this.store.dispatch(new IncrementAction(3));
  }

  decrement() {
    this.store.dispatch(decrement({ value: 3 }));
  }
}
