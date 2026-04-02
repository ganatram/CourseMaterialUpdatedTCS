//Listing 3 - placeholder static (single)
/* export function EditableTimerList() {
  return (
    <div className="ui three column centered grid">
      <div className="column">
        <div>EditableTimerList placeholder</div>
      </div>
    </div>
  );
} */

//Listing 8 Expanding EditableTimerList to show EditableTimer placeholders
/* export function EditableTimerList() {  
  return (
    <div id='timers'>  
      <div>EditableTimer 1</div>
      <div>EditableTimer 2</div>
    </div>
  );
} */

//Listing 10 Expanding EditableTimerList to show EditableTimer components(not placeholders)
/* import { EditableTimer } from "./EditableTimer";

export function EditableTimerList() {  
  return (
    <div id='timers'>  
        <EditableTimer/>  
        <EditableTimer/>  
    </div>
  );
} */

//Listing 12 passing some props to EditableTimer
//not Stateful currently
/* import { EditableTimer } from "./EditableTimer";  

export function EditableTimerList() {  
  return (
    <div id='timers'>  
        <EditableTimer
          title='Learn React'
          project='Web Domination'
          elapsed='8986300'
          runningSince={null}
          editFormOpen={false}  
        />
        <EditableTimer
          title='Learn extreme ironing'
          project='World Domination'
          elapsed='3890985'
          runningSince={null}
          editFormOpen={true}
        />  
    </div>
  );
} */


//Listing 21 - receiving props from Timer Dashboard
/* import { EditableTimer } from "./EditableTimer";

export function EditableTimerList({ timers }) { 

  const timers1 = timers.map((timer) => (
    <EditableTimer
      key={timer.id}
      id={timer.id}
      title={timer.title}
      project={timer.project}
      elapsed={timer.elapsed}
      runningSince={timer.runningSince}
    />
  ));
  return <div id="timers">{timers1}</div>;
} */




// Listing 29 
/* import { EditableTimer } from "./EditableTimer";

export function EditableTimerList(props) { 

  const timers1 = props.timers.map((timer) => (
    <EditableTimer
      key={timer.id}
      id={timer.id}
      title={timer.title}
      project={timer.project}
      elapsed={timer.elapsed}
      runningSince={timer.runningSince}
      onFormSubmit={props.onFormSubmit}
    />
  ));
  return <div id="timers">{timers1}</div>;
} */





// Listing 32 
import { EditableTimer } from "./EditableTimer";

export function EditableTimerList(props) { 

  const timers1 = props.timers.map((timer) => (
    <EditableTimer
      key={timer.id}
      id={timer.id}
      title={timer.title}
      project={timer.project}
      elapsed={timer.elapsed}
      runningSince={timer.runningSince}
      onFormSubmit={props.onFormSubmit}
      onTrashClick={props.onTrashClick}

    />
  ));
  return <div id="timers">{timers1}</div>;
}

