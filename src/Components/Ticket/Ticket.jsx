import calender from '../../assets/calender.svg'
import yellowDot from '../../assets/yellowDot.png'
import greenDot from '../../assets/greenDot.png'

const Ticket = ({ticket, onClick}) => {
    return (
        <div onClick={onClick} className='w-95/100 mx-auto md:mx-0 md:w-xl shadow-xl bg-white rounded-[5px] cursor-pointer'>
            <div className='p-4 space-y-2'>
                <div className='flex justify-between items-center'>
                    <h2 className='font-bold md:font-medium text-[0.9rem] md:text-[18px]'>{ticket.title}</h2>
                    {ticket.status==='Open' ? <div className='flex bg-[#B9F8CF] px-1 rounded-2xl'>
                        <div className='flex items-center pr-1.5'>
                            <img className='w-[22px] h-[22px]' src={greenDot} alt="" />
                            <h3>{ticket.status}</h3>
                        </div>
                    </div> : <div className='flex bg-[#F8F3B9] px-1 rounded-2xl'>
                        <div className='flex gap-1 items-center pr-1.5 px-1'>
                            <img className='w-[14px] h-[14px]' src={yellowDot} alt="" />
                            <h3>{ticket.status}</h3>
                        </div>
                    </div>}
                </div>
                <p>
                    {ticket.description}
                </p>
                <div className='flex justify-between items-center'>
                    <div className='flex gap-2 text-[0.6rem] md:text-[14px]'>
                        <h3><span>#</span>{ticket.id}</h3>
                        {
                            ticket.priority==='HIGH PRIORITY' && <h3 className='text-[#F83044]'>{ticket.priority}</h3>
                        }
                        {
                            ticket.priority==='MEDIUM PRIORITY' && <h3 className='text-[#FEBB0C]'>{ticket.priority}</h3>
                        }
                        {
                            ticket.priority==='LOW PRIORITY' && <h3 className='text-[#02A53B]'>{ticket.priority}</h3>
                        }
                    </div>
                    <div className='flex items-center gap-2 text-[0.6rem] md:text-[14px]'>
                        <h3>{ticket.customer}</h3>
                        <img className='h-6 w-6' src={calender} alt="" />
                        <h3>{ticket.createdAt}</h3>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Ticket;