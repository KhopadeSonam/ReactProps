import React from 'react'
import Greeting from './Greeting'

export default function App() {
  let age = 21;
  let skill = ["Javascript", "Python", "Java", "HTML", "CSS"];
  return (
    <div>
      <h1>Welcome to Props</h1>
      <h2>Thank You!</h2>
      <h3>This is a React project</h3>
      <Greeting name = "Aishwarya" age1 = {age} item = {skill}/>
    </div>
  )
}
