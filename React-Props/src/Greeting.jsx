//the props can send from one component to another component
// props makes reusable
// We cannot override the properties which means if the value is declared in the parent component we cannot change it in child component.
// props use to interact from component to component
// you cannot send data from child to parent 
// Here App.jsx is a parent and Greeting.jsx is child 

import React from 'react'

export default function Greeting(props) {
  return (
    <div>
      <h2>Good morning {props.name} !</h2>
      <h2>{props.name}'s age is {props.age1}!</h2>
      <h2>{props.name} best skills are: </h2>
      <ul>
        {props.item.map((skill, index) => (
            <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  )
}

