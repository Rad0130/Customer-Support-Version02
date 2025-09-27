import React, { useEffect} from 'react';
import { toast } from "react-toastify";

const Task = ({ticket,ticketList,setTicketList,setCount,resolvedList,setResolvedlist,setNewTickets}) => {
    useEffect(()=>{
        if(ticket){
            setTicketList(prev=>{
                if(prev.find(t=>t.id===ticket.id)){return prev}
                return [...prev,ticket]
            })
            toast("Ticket is added to the task and it is in-progress")  
        }
    },[ticket,setTicketList])
    
    useEffect(()=>{
        setCount(ticketList.length)
    },[setCount,ticketList])

    const handleComplete=(id,t)=>{
        const updatedTicketList=ticketList.filter(t=>t.id!=id)
        setTicketList(updatedTicketList)
        setNewTickets(prev=>prev.filter(t=>t.id!=id))
        // toast("The Ticket is resolved successfully!")
        toast(`${t.title} is resolved successfully!`)
        let resolved=ticketList.filter(t=>t.id===id)
        resolved=[...resolvedList,resolved]
        setResolvedlist(resolved)
    }
    return (
        <div className='ml-0 md:ml-8 px-2 md:px-0 w-full md:w-3/10'>
                <div className='mb-6'>
                    <h1 className='font-semibold text-2xl mb-3 text-[#34485A]'>Task Status</h1>
                    {
                        ticketList.length>0? (
                            ticketList.map(t=><div key={t.id} className='w-full bg-white rounded-[5px] mb-4'>
                            <div className='p-4 space-y-4'>
                                <h1 className='font-medium text-[18px]'>{t.title}</h1>
                                <button onClick={()=>handleComplete(t.id,t)} className='w-full bg-[#02A53B] text-white py-2 rounded-[5px] cursor-pointer font-bold'>Complete</button>
                            </div>
                        </div>)
                        ):<p className='font-medium text-[18px]'>Select a ticket to add to Task Status</p>
                        
                    }
                    
                </div>
                <div>
                    <h1 className='font-semibold text-2xl mb-3 text-[#34485A]'>Resolved Task</h1>
                    {
                        resolvedList.length>0? (
                            resolvedList.map(t=>
                                <div key={t[0].id} className='bg-[#E0E7FF] mb-3 py-5 pl-4 rounded-[5px]'>
                                    <h1 className='font-medium text-[18px]'>{t[0].title}</h1>
                                </div>
                            )
                        ): <p className='font-medium text-[18px]'>No resolved tasks yet.</p>
                    }
                </div>
        </div>
    );
};

export default Task;