import { Suspense } from 'react'
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Resolve from './Components/Resolve/Resolve'
import Tickets from './Components/Tickets/Tickets'
import Footer from './Components/Footer/Footer'
import { ToastContainer} from 'react-toastify';
import React, { useState } from 'react';

const loadTickets =async () => {
    const res=await fetch("/tickets.json")
    return res.json()
  }

const ticketsPromise = loadTickets()

function App() {
  const [selected,setSelected]=useState(null)
  const [ticketList,setTicketList]=useState([])
  const [resolvedList,setResolvedlist]=useState([])
  const [count,setCount]=useState(0)

  return (
    <>
      <Navbar></Navbar>
      <div className='bg-gray-100 pb-15'>
        <Resolve resolvedList={resolvedList} count={count} setCount={setCount}></Resolve>
        <Suspense fallback={<div className='text-center'>Tickets Loading...</div>}>
          <Tickets resolvedList={resolvedList} setResolvedlist={setResolvedlist} selected={selected} setSelected={setSelected} ticketList={ticketList} setTicketList={setTicketList} setCount={setCount} ticketsPromise={ticketsPromise}></Tickets>
        </Suspense>
      </div>
      <Footer></Footer>
      <ToastContainer/>
    </>
  )
}

export default App
