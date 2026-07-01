import { useState } from 'react';
import Logo from "../assets/images/logo.png"
import { Menu, X } from 'lucide-react';


export default function Header() {
  const [isOpen, setIsOPen] = useState(false);
  return (
    <div className="relative z-100 flex items-center pt-6 justify-between h-20 px-4 border-b border-b-(--color-border) md:flex md:items-center md:pt-0">
      <div className="flex gap-1 items-center">
        <img src= {Logo} alt="TallyLog" className='w-10 h-auto object-cover' />
        <h3 className="text-xl text-(--color-primary-deep) font-[650]">
          Tally<span className="text-(--color-primary)">Log</span>
        </h3>
      </div>
      <nav className="hidden lg:flex">
        <ul className="flex justify-between items-center gap-6">
          <li>
            <a href="" className="text-(--color-text-primary) text-[1.1rem] cursor-pointer">
              Home
            </a>
          </li>
          <li>
            <a href="" className="text-(--color-text-primary) text-[1.1rem] cursor-pointer">
              About
            </a>
          </li>
          <li>
            <a href="" className="text-(--color-text-primary) text-[1.1rem] cursor-pointer">
              Features
            </a>
          </li>
          <li>
            <a href="" className="text-(--color-text-primary) text-[1.1rem] cursor-pointer">
              How it works
            </a>
          </li>
          <li>
            <a href="" className="text-(--color-text-primary) text-[1.1rem] cursor-pointer">
              Pricing
            </a>
          </li>
        </ul>
      </nav>
      <div className="hidden lg:flex justify-between items-center gap-6">
        <button className="border-2 border-(--color-primary) rounded-2xl text-(--color-primary-deep) px-2 py-1.5 cursor-pointer text-[1.1rem]">
          Sign In
        </button>
        <button className="bg-(--color-primary) text-(--color-surface) rounded-2xl p-2 cursor-pointer text-[1.1rem]">
          Get Started
        </button>
      </div>

      {/* Hamburger Menu */}

      <button className=" lg:hidden flex flex-col gap-2 p-2" onClick={()=> setIsOPen(!isOpen)} aria-label='Toggle menu'>
         {isOpen ? <X size={30} /> : <Menu size={30} />}
      </button>

      {/* Mobile dropdown */}

      {isOpen && (
        <div className="fixed top-0 left-0 h-screen bg-white shadow-2xl transition-transform duration-300 ease-in-out z-55
        flex flex-col p-10 gap-8
        w-[70%] sm:w-[40%] lg:hidden
        ${isOpen ? 'translate-x-0' : '-translate-x-full'})">
          <ul className="flex flex-col gap-4 py-4">
            <li>
              <a href="" className="text-(--color-text-primary) text-[1.1rem] cursor-pointer">
                Home
              </a>
            </li>
            <li>
              <a href="" className="text-(--color-text-primary) text-[1.1rem] cursor-pointer">
                About
              </a>
            </li>
            <li>
              <a
                href=""
                className="text-(--color-text-primary) text-[1.1rem] cursor-pointer">
                Features
              </a>
            </li>
            <li>
              <a href="" className="text-(--color-text-primary) text-[1.1rem] cursor-pointer">
                How it works
              </a>
            </li>
            <li>
              <a href="" className="text-(--color-text-primary) text-[1.1rem] cursor-pointer">
                Pricing
              </a>
            </li>
            <li className="flex flex-col w-full  gap-4 mt-4">
              <button className="border-2 border-(--color-primary) rounded-2xl text-(--color-primary-deep) px-2 py-1.5 cursor-pointer text-[1.1rem]">
                Sign In
              </button>
              <button className="bg-(--color-primary) text-(--color-surface) rounded-2xl p-2 cursor-pointer text-[1.1rem]">
                Get Started
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
