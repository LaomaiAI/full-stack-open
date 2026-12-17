import React,{useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import Todo from './Todo.js'
const API=import.meta.env.VITE_BACKEND_URL||'/api'
function App(){const[todos,setTodos]=useState([]);const[text,setText]=useState('')
 const load=()=>fetch(`${API}/todos`).then(r=>r.json()).then(setTodos)
 useEffect(()=>{load()},[])
 const add=async e=>{e.preventDefault();await fetch(`${API}/todos`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})});setText('');load()}
 const del=async t=>{await fetch(`${API}/todos/${t.id}`,{method:'DELETE'});load()}
 const toggle=async t=>{await fetch(`${API}/todos/${t.id}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({done:!t.done})});load()}
 return <div><h1>Todos</h1><ul>{todos.map(t=><Todo key={t.id} todo={t} onDelete={del} onToggle={toggle}/>)}</ul><form onSubmit={add}><input value={text} onChange={e=>setText(e.target.value)}/><button>add</button></form></div>}
createRoot(document.getElementById('root')).render(<App/>)
