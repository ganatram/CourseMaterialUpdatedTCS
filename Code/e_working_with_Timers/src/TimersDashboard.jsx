// import { Component } from "react";
// import { millisecondsToHuman,newTimer,findById,renderElapsedString } from "../helpers";

//listing 1 - create a TimerDashboard
/* export function TimersDashboard(){
    return (
      <div className="ui three column centered grid">
        <div className="column">
          <div>EditableTimerList</div>
          <div>ToggleableTimerForm</div>
        </div>
      </div>
    ); 
  } */

//listing 5 - placeholder - EditableTimerList & ToggleableTimerForm
/* import { EditableTimerList } from "./EditableTimerList";
import { ToggleableTimerForm } from "./ToggleableTimerForm";

export function TimersDashboard() {
  return (
    <div className="ui three column centered grid">
      <div className="column">
        <EditableTimerList />
        <ToggleableTimerForm isOpen={true}/>    
      </div>
    </div>
  );
}  */

// Listing 20 - working with first changes with State - creating state for timers[]
/* import { EditableTimerList } from "./EditableTimerList";
import { ToggleableTimerForm } from "./ToggleableTimerForm";
import { useState } from "react";

export function TimersDashboard() {
  const staticState = [
    {
      title: "Practice squat",
      project: "Gym Chores",
      id: uuid.v4(),
      elapsed: 5456099,
      runningSince: Date.now(),
    },
    {
      title: "Bake squash",
      project: "Kitchen Chores",
      id: uuid.v4(),
      elapsed: 1273998,
      runningSince: null,
    },
  ];

  const [timers, setTimers] = useState(staticState);

  return (
    <div className="ui three column centered grid">
      <div className="column">
        <EditableTimerList timers={timers} />

        <ToggleableTimerForm />
      </div>
    </div>
  );
} */

// listing 26
/* import { EditableTimerList } from "./EditableTimerList";
import { ToggleableTimerForm } from "./ToggleableTimerForm";
import { useState } from "react";
import { newTimer } from "../helpers";

export function TimersDashboard() {
  const staticState = [
    {
      title: "Practice squat",
      project: "Gym Chores",
      id: uuid.v4(),
      elapsed: 5456099,
      runningSince: Date.now(),
    },
    {
      title: "Bake squash",
      project: "Kitchen Chores",
      id: uuid.v4(),
      elapsed: 1273998,
      runningSince: null,
    },
  ];

  const [timers, setTimers] = useState(staticState);

  function handleCreateFormSubmit (timer) {
    createTimer(timer);
  };

  function createTimer (timer){
    const t = newTimer(timer);
    setTimers(timers.concat(t));
  };


  return (
    <div className="ui three column centered grid">
      <div className="column">
        <EditableTimerList timers={timers} />
        <ToggleableTimerForm onFormSubmit={handleCreateFormSubmit} />
      </div>
    </div>
  );
} */

// listing 30
/* import { EditableTimerList } from "./EditableTimerList";
import { ToggleableTimerForm } from "./ToggleableTimerForm";
import { useState } from "react";
import { newTimer } from "../helpers";

export function TimersDashboard() {
  const staticState = [
    {
      title: "Practice squat",
      project: "Gym Chores",
      id: uuid.v4(),
      elapsed: 5456099,
      runningSince: Date.now(),
    },
    {
      title: "Bake squash",
      project: "Kitchen Chores",
      id: uuid.v4(),
      elapsed: 1273998,
      runningSince: null,
    },
  ];

  const [timers, setTimers] = useState(staticState);

  function handleCreateFormSubmit(timer) {
    createTimer(timer);
  }

  function handleEditFormSubmit(attrs) {
    updateTimer(attrs);
  }

  function createTimer(timer) {
    const t = newTimer(timer);
    setTimers(timers.concat(t));
  }

  function updateTimer(attrs) {
    setTimers(
      timers.map((timer) => {
        if (timer.id === attrs.id) {
          return Object.assign({}, timer, {
            title: attrs.title,
            project: attrs.project,
          });
        } else {
          return timer;
        }
      })
    );
  } 

  return (
    <div className="ui three column centered grid">
      <div className="column">
        <EditableTimerList
          timers={timers}
          onFormSubmit={handleEditFormSubmit}
        /> 
        <ToggleableTimerForm onFormSubmit={handleCreateFormSubmit} />
      </div>
    </div>
  );
} */

// listing 33
import { EditableTimerList } from "./EditableTimerList";
import { ToggleableTimerForm } from "./ToggleableTimerForm";
import { useState } from "react";
import { newTimer } from "../helpers";

export function TimersDashboard() {
  const staticState = [
    {
      title: "Practice squat",
      project: "Gym Chores",
      id: uuid.v4(),
      elapsed: 5456099,
      runningSince: Date.now(),
    },
    {
      title: "Bake squash",
      project: "Kitchen Chores",
      id: uuid.v4(),
      elapsed: 1273998,
      runningSince: null,
    },
  ];

  const [timers, setTimers] = useState(staticState);

  function handleCreateFormSubmit(timer) {
    createTimer(timer);
  }

  function handleEditFormSubmit(attrs) {
    updateTimer(attrs);
  }

  function handleTrashClick(timerId) {
    deleteTimer(timerId);
  }

  function createTimer(timer) {
    const t = newTimer(timer);
    setTimers(timers.concat(t));
  }

  function updateTimer(attrs) {
    setTimers(
      timers.map((timer) => {
        if (timer.id === attrs.id) {
          return Object.assign({}, timer, {
            title: attrs.title,
            project: attrs.project,
          });
        } else {
          return timer;
        }
      })
    );
  }

  function deleteTimer(timerId){
    setTimers(timers.filter((t) => t.id !== timerId));
  }; 

  return (
    <div className="ui three column centered grid">
      <div className="column">
        <EditableTimerList
          timers={timers}
          onFormSubmit={handleEditFormSubmit}
          onTrashClick={handleTrashClick}  

        />
        <ToggleableTimerForm onFormSubmit={handleCreateFormSubmit} />
      </div>
    </div>
  );
}


