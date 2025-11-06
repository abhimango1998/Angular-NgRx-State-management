import { Action, createAction, props } from '@ngrx/store';

export const init = createAction('[] Init');

export const set = createAction('[Counter] Set', props<{ value: number }>());

export const increment = createAction(
  '[Counter] increment',
  props<{ value: number }>()
);

export const decrement = createAction(
  '[Counter] decrement',
  props<{ value: number }>()
);

// export const INCREMENT = '[Counter] increment';

// export class IncrementAction implements Action {
//   readonly type = INCREMENT;

//   constructor(public value: number) {}
// }

// export type CounterActions = IncrementAction;
