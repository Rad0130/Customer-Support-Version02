import React from 'react';
import vector1 from '../../assets/vector1.png'

const Resolve = ({count,resolvedList}) => {
    return (
        <div className='max-w-[1700px] mx-auto'>
            <div className='flex flex-col md:flex-row justify-between px-3 md:px-0 py-5 md:py-20'>
                <div
                    className='flex justify-center items-center w-full md:w-49/100 h-64 text-white rounded-xl bg-cover bg-center relative overflow-hidden mb-3 md:mb-0'
                    style={{backgroundImage: `linear-gradient(to right, #632EE3, #9F62F2)`}}
                    >
                    <img src={vector1} alt="" className="absolute left-0 top-0 h-full opacity-80"
                    />

                    <img src={vector1} alt="" className="absolute right-0 top-0 h-full opacity-40 transform scale-x-[-1]"
                    />

                    <div className="text-center relative">
                        <h2 className="text-xl">In-Progress</h2>
                        <h1 className="font-semibold text-6xl">{count}</h1>
                    </div>
                </div>

                <div 
                className='flex justify-center items-center w-full md:w-49/100 h-64 text-white rounded-xl bg-cover bg-center relative overflow-hidden' 
                style={{backgroundImage: `linear-gradient(to right, #54CF68, #00827A)`}}>
                    <img src={vector1} alt="" className="absolute left-0 top-0 h-full opacity-80"
                    />

                    <img src={vector1} alt="" className="absolute right-0 top-0 h-full opacity-40 transform scale-x-[-1]"
                    />
                    <div className='text-center'>
                        <h2 className='text-xl'>Resolved</h2>
                        <h1 className='font-semibold text-6xl'>{resolvedList.length}</h1>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Resolve;