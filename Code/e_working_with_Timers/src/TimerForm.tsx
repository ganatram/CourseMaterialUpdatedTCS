// Listing 14 - Preparing TimerForm Component with static placeholder
/* export function TimerForm() {
  return <div>Timer Form Placeholder</div>;
} */

// Listing 18 - receiving props from parent (EditableTimer)
/* export function TimerForm({title,project}) {  
  const submitText = title ? 'Update' : 'Create';
  return (
    <div className='ui centered card'>
      <div className='content'>
        <div className='ui form'>
          <div className='field'>
            <label>Title</label>
            <input type='text' defaultValue={title} />
          </div>
          <div className='field'>
            <label>Project</label>
            <input type='text' defaultValue={project} />
          </div>
          <div className='ui two bottom attached buttons'>
            <button className='ui basic blue button'>
              {submitText}
            </button>
            <button className='ui basic red button'>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} */


//Listing 24 TimerForm has a 'Form' and Forms should have state in React

import { useState } from "react";

export function TimerForm(props) {
  
  const [title, setTitle] = useState(props.title || '');    
  const [project, setProject] = useState(props.project || '');  

  function handleTitleChange(e){    
    setTitle(e.target.value);
  };

  function handleProjectChange(e){
    setProject(e.target.value);
  };

  function handleSubmit(){ 
    props.onFormSubmit({
      id: props.id,
      title: title,
      project: project,
    });
  };



const submitText = props.id ? 'Update' : 'Create';


  return (
    <div className="ui centered card">
      <div className="content">
        <div className="ui form">
          <div className="field">
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={handleTitleChange}
            />
          </div>
          <div className="field">
            <label>Project</label>
            <input
              type="text"
              value={project}   
              onChange={handleProjectChange}
            />
          </div>  
          <div className='ui two bottom attached buttons'>
              <button
                className='ui basic blue button'
                onClick={handleSubmit}  
              >
                {submitText}
              </button>
              <button
                className='ui basic red button'
                onClick={props.onFormClose} 
              >
                Cancel
              </button>
            </div>
        </div>
      </div>
    </div>
  );
}

//app-7.jsx - update

/* import { Component } from "react";

export class TimerForm extends Component {
  state = {
    title: this.props.title || '',
    project: this.props.project || '',
  };

  handleTitleChange = (e) => {
    this.setState({ title: e.target.value });
  };

  handleProjectChange = (e) => {
    this.setState({ project: e.target.value });
  };

  handleSubmit = () => {
    this.props.onFormSubmit({
      id: this.props.id,
      title: this.state.title,
      project: this.state.project,
    });
  };

  render() {
    const submitText = this.props.id ? 'Update' : 'Create';
    return (
      <div className='ui centered card'>
        <div className='content'>
          <div className='ui form'>
            <div className='field'>
              <label>Title</label>
              <input
                type='text'
                value={this.state.title}
                onChange={this.handleTitleChange}
              />
            </div>
            <div className='field'>
              <label>Project</label>
              <input
                type='text'
                value={this.state.project}
                onChange={this.handleProjectChange}
              />
            </div>
            <div className='ui two bottom attached buttons'>
              <button
                className='ui basic blue button'
                onClick={this.handleSubmit}
              >
                {submitText}
              </button>
              <button
                className='ui basic red button'
                onClick={this.props.onFormClose}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
 */
