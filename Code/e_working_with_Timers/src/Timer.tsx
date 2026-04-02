// Listing 15 - Preparing Timer Component with static placeholder
/* export function Timer() {
  return <div>Timer Placeholder</div>;
} */

// Listing 19 - receiving props from parent (EditableTimer)

/* import { renderElapsedString } from "../helpers";

export function Timer({elapsed,title,project}) {    
  const elapsedString = renderElapsedString(elapsed); 
  return (
    <div className='ui centered card'>
      <div className='content'>
        <div className='header'>
          {title}
        </div>
        <div className='meta'>
          {project}
        </div>
        <div className='center aligned description'>
          <h2>
            {elapsedString}  
          </h2>
        </div>
        <div className='extra content'>
          
          <span className='right floated edit icon'>

            <i className='edit icon' />
          </span>
          <span className='right floated trash icon'>
            <i className='trash icon' />
          </span>
        </div>
      </div>
      <div className='ui bottom attached blue basic button'>
        Start
      </div>
    </div>
  );
} */




// Listing 27 - receiving props from parent (EditableTimer)
/* import { renderElapsedString } from "../helpers";

export function Timer({ elapsed, title, project,onEditClick }) {  
  const elapsedString = renderElapsedString(elapsed);
  return (
    <div className="ui centered card">
      <div className="content">
        <div className="header">{title}</div>
        <div className="meta">{project}</div>
        <div className="center aligned description">
          <h2>{elapsedString}</h2>
        </div>
        <div className="extra content">
          <span className="right floated edit icon" onClick={onEditClick}>  
            <i className="edit icon" />
          </span>
          <span className="right floated trash icon">
            <i className="trash icon" />
          </span>
        </div>
      </div>
      <div className="ui bottom attached blue basic button">Start</div>
    </div>
  );
} */





// Listing 31 - 
/* import { renderElapsedString } from "../helpers";

export function Timer(props) {   

  function handleTrashClick(){  
    props.onTrashClick(props.id);
  };


  const elapsedString = renderElapsedString(props.elapsed);
  return (
    <div className="ui centered card">
      <div className="content">
        <div className="header">{props.title}</div>
        <div className="meta">{props.project}</div>
        <div className="center aligned description">
          <h2>{props.elapsedString}</h2>
        </div>
        <div className="extra content">
          <span className="right floated edit icon" onClick={props.onEditClick}>  
            <i className="edit icon" />
          </span>

          <span
              className='right floated trash icon'
              onClick={handleTrashClick}  
            >

            <i className="trash icon" />
          </span>
        </div>
      </div>
      <div className="ui bottom attached blue basic button">Start</div>
    </div>
  );
} */



//Listing 33 
import { renderElapsedString } from "../helpers";

export function Timer(props) {  
  
  function componentDidMount() {
    forceUpdateInterval = setInterval(() => forceUpdate(), 50);
  }

  function componentWillUnmount() {  
    clearInterval(forceUpdateInterval);
  }

  function handleTrashClick(){  
    props.onTrashClick(props.id);
  };


  const elapsedString = renderElapsedString(
    props.elapsed, props.runningSince
  );

  return (
    <div className="ui centered card">
      <div className="content">
        <div className="header">{props.title}</div>
        <div className="meta">{props.project}</div>
        <div className="center aligned description">
          <h2>{props.elapsedString}</h2>
        </div>
        <div className="extra content">
          <span className="right floated edit icon" onClick={props.onEditClick}>  
            <i className="edit icon" />
          </span>

          <span
              className='right floated trash icon'
              onClick={handleTrashClick}  
            >

            <i className="trash icon" />
          </span>
        </div>
      </div>
      <div className="ui bottom attached blue basic button">Start</div>
    </div>
  );
} 
