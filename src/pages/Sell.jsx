import React from 'react'
import SellForm from '../components/SellForm'
export default function Sell(){
  return (<div><h1 className="text-2xl font-bold">Sell</h1><SellForm onAdd={async (p)=>{alert('Published: '+p.title)}} /></div>)
}
