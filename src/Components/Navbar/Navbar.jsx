import React from 'react';

const Navbar = () => {
    return (
        <div className="flex flex-col md:flex-row navbar bg-base-100 max-w-[1700px] mx-auto">
            <div className="flex-1">
                <a className="font-bold text-xl">CS — Ticket System</a>
            </div>
            <div className='flex flex-col md:flex-row items-center gap-6'>
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <h3>Home</h3>
                    <h3>FAQ</h3>
                    <h3>Changelog</h3>
                    <h3>Blog</h3>
                    <h3>Download</h3>
                    <h3>Contact</h3>
                </div>
                <div>
                    <button className='btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white'><span className='mr-2'>+</span>New Ticket</button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;