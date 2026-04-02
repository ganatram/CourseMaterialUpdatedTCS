//listing 4 - ToggleableTimerForm not statefull - only placeholder
/* export function ToggleableTimerForm() {
  return (
    <div className="ui three column centered grid">
      <div className="column">
        <div>ToggleableTimerForm placeholder</div>
      </div>
    </div>
  );
} */

// //listing 6 - ToggleableTimerForm trying to change state based on  ful prop 'isOpen'
/* import { TimerForm } from "./TimerForm";

export function ToggleableTimerForm({isOpen}) {   
  if (isOpen) {  
    return <TimerForm />;
  } else {
    return (
      <div className="ui basic content center aligned segment">
        <button className="ui basic button icon">
          <i className="plus icon" />
        </button>
      </div>
    );
  }
} */

// Listing 23 - adding state to ToggleableTimerForm
/* import { useState } from "react";
import { TimerForm } from "./TimerForm";

export function ToggleableTimerForm() {
  const [isOpen, setisOpen] = useState(false);   

  function handleFormOpen() {
    setisOpen(true);
  }

  if (isOpen) {
    return <TimerForm />;
  } else {
    return (
      <div className="ui basic content center aligned segment">
        <button className="ui basic button icon" onClick={handleFormOpen}>
          <i className="plus icon" />
        </button>
      </div>
    );
  }
} */

// Listing 25 -
import { useState } from "react";
import { TimerForm } from "./TimerForm";

export function ToggleableTimerForm(props) {
  const [isOpen, setisOpen] = useState(false);

  function handleFormOpen() {
    setisOpen(true);
  }

  function handleFormClose() {
    setisOpen(false);
  }

  function handleFormSubmit(timer) {
    props.onFormSubmit(timer);
    setisOpen(false);
  }

  if (isOpen) {
    return (
      <TimerForm
        onFormSubmit={handleFormSubmit}
        onFormClose={handleFormClose}
      />
    );
  } else {
    return (
      <div className="ui basic content center aligned segment">
        <button className="ui basic button icon" onClick={handleFormOpen}>
          <i className="plus icon" />
        </button>
      </div>
    );
  }
}
