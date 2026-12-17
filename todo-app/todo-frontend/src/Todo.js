import React from 'react'
export default function Todo({todo,onDelete,onToggle}){return React.createElement('li',null,React.createElement('span',{style:{textDecoration:todo.done?'line-through':'none'}},todo.text),' ',React.createElement('button',{onClick:()=>onToggle(todo)},'toggle'),' ',React.createElement('button',{onClick:()=>onDelete(todo)},'delete'))}
