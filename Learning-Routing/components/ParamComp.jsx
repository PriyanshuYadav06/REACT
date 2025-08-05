import React from 'react'
import { useParams } from 'react-router'

export default function ParamComp() {
    const {id}=useParams();
  return (
    <div>
      <h1>Param:{id}</h1>
    </div>
  )
}
