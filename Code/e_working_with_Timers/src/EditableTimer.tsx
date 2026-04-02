// Listing 9 - preparing an EditableTimer with a static placeholder
/* export function EditableTimer(){
   return (  
        <div>EditableTimer placeholder</div>  
    );
} */

// Listing 11 & 13 - making EditableTimer - stateful via props -   (from its parent - EditableTimerList)
/* export function EditableTimer({editFormOpen}){
    if (editFormOpen) {
      return <div>TimerForm placeholder</div>;
    } else {
      return <div>Timer placeholder</div>;
    }
} 
 */

// Listing 11 - making EditableTimer - stateful via props -   (from its parent - EditableTimerList)
/* import { Component } from "react";

export class EditableTimer extends Component {
  render() {
    if (this.props.editFormOpen) {
      return <div>TimerForm placeholder</div>;
    } else {
      return <div>Timer placeholder</div>;
    }
  }
}
 */

// Listing 13 - making EditableTimer - stateful via props -  (from its parent - EditableTimerList)

// import { Component } from "react";

// export class EditableTimer extends Component {
//     render() {
//         if (this.props.editFormOpen) {
//             return <div>TimerForm placeholder</div>;
//           } else {
//             return <div>Timer placeholder</div>;
//           }
//     }
//
//}

// Listing 16 - making EditableTimer - incorporate child components
/* import { TimerForm } from "./TimerForm";
import {Timer} from "./Timer"
import React from "react";

export function EditableTimer({editFormOpen}){
  if (editFormOpen) {
    return <TimerForm/>;
  } else {
    return <Timer/>;
  }
}  */

// Listing 17 - making EditableTimer - incorporate child components
/* import { TimerForm } from "./TimerForm";
import { Timer } from "./Timer";

export function EditableTimer({
  editFormOpen,
  title,
  project,
  elapsed,
  runningSince,
}) {
  if (editFormOpen) {
    return <TimerForm title={title} project={project} />;
  } else {
    return (
      <Timer
        title={title}
        project={project}
        elapsed={elapsed}
        runningSince={runningSince}
      />
    );
  }
} */

// Listing 22 - adding 'State' to EditableTimer
/* import { TimerForm } from "./TimerForm";
import { Timer } from "./Timer";
import { useState } from "react";

export function EditableTimer(props) {
  const [editFormOpen, setEditFormOpen] = useState(false);

  if (editFormOpen) {
    return (
      <TimerForm id={props.id} title={props.title} project={props.project} />
    );
  } else {
    return (
      <Timer
        id={props.id}
        title={props.title}
        project={props.project}
        elapsed={props.elapsed}
        runningSince={props.runningSince}
      />
    );
  }
} */

// Listing 28
/* import { TimerForm } from "./TimerForm";
import { Timer } from "./Timer";
import { useState } from "react";

export function EditableTimer(props) {
  const [editFormOpen, setEditFormOpen] = useState(false);

  function handleEditClick() {
    openForm();
  }

  function handleFormClose() {
    closeForm();
  }

  function handleSubmit(timer) {
    props.onFormSubmit(timer);
    closeForm();
  }

  function closeForm() {
    setEditFormOpen(false);
  }

  function openForm() {
    setEditFormOpen(true);
  }

  if (editFormOpen) {
    return (
      <TimerForm
        id={props.id}
        title={props.title}
        project={props.project}
        onFormSubmit={handleSubmit}
        onFormClose={handleFormClose}
      />
    );
  } else {
    return (
      <Timer
        id={props.id}
        title={props.title}
        project={props.project}
        elapsed={props.elapsed}
        runningSince={props.runningSince}
        onEditClick={handleEditClick}
      />
    );
  }
} */

// Listing 31
import { TimerForm } from "./TimerForm";
import { Timer } from "./Timer";
import { useState } from "react";

export function EditableTimer(props) {
  const [editFormOpen, setEditFormOpen] = useState(false);

  function handleEditClick() {
    openForm();
  }

  function handleFormClose() {
    closeForm();
  }

  function handleSubmit(timer) {
    props.onFormSubmit(timer);
    closeForm();
  }

  function closeForm() {
    setEditFormOpen(false);
  }

  function openForm() {
    setEditFormOpen(true);
  }

  if (editFormOpen) {
    return (
      <TimerForm
        id={props.id}
        title={props.title}
        project={props.project}
        onFormSubmit={handleSubmit}
        onFormClose={handleFormClose}
      />
    );
  } else {
    return (
      <Timer
        id={props.id}
        title={props.title}
        project={props.project}
        elapsed={props.elapsed}
        runningSince={props.runningSince}
        onEditClick={handleEditClick}
        onTrashClick={props.onTrashClick}
      />
    );
  }
}
