import React, { use, useState } from 'react';
import Ticket from '../Ticket/Ticket';
import Task from '../Task/Task';

const Tickets = ({ticketsPromise,count,setCount,ticketList,setTicketList,selected,setSelected,resolvedList,setResolvedlist}) => {
    const tickets=use(ticketsPromise)
    const [newTickets,setNewTickets]=useState(tickets)
    return (
        <div className='max-w-[1700px] mx-auto flex flex-col md:flex-row'>
            <div className='w-full md:w-7/10 mb-6 md:mb-0'>
                <h1 className='font-semibold text-2xl mb-3 text-[#34485A] ml-4 md:ml-0'>Customer Tickets</h1>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    {
                    newTickets.map(ticket=><Ticket onClick={()=>setSelected(ticket)} key={ticket.id} ticket={ticket}></Ticket>)
                    }
                </div>
            </div>
            <Task setNewTickets={setNewTickets} tickets={tickets} resolvedList={resolvedList} setResolvedlist={setResolvedlist} count={count} setCount={setCount} ticketList={ticketList} setTicketList={setTicketList} ticket={selected}></Task>
        </div>
    );
};

export default Tickets;