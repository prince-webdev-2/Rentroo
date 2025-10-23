import { NavLink } from "react-router-dom";
import { useAppContext } from "../context/AppContext.jsx";

function Navbar() {
    const {isLogin, setIsLogin}= useAppContext();
  return (
    <>
      <div className='grid grid-cols-[55%_45%] py-4 px-8 items-center justify-center'>
        <div>
            <NavLink to={'/'}>
                <h1 className="font-bold tracking-[5px]">RENTR<span className="text-[#ff5e00]">O</span><span className="text-[#790000]">O</span></h1>
            </NavLink>
        </div>
        {/* For Desktop */}
        <div className='flex justify-between items-center max-lg:hidden'>
            <NavLink to={'/'} className="group">
                <p className="text-[#4a4848] group-hover:text-[black] duration-300">Home</p><hr className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </NavLink>
            <NavLink to={'/'} className="group">
                <p className="text-[#4a4848] group-hover:text-[black] duration-300">Cars</p><hr className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </NavLink>  
            <NavLink to={'/'} className="group">
                <p className="text-[#4a4848] group-hover:text-[black] duration-300">My Bookings</p><hr className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </NavLink>
            <NavLink to={'/'} className="group">
                <p className="text-[#4a4848] group-hover:text-[black] duration-300">List Cars</p><hr className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </NavLink>
            <input type="search" placeholder="Search cars" className="border-2 border-[#0000005b] rounded-lg py-1 px-2" />
            <button type='button' className="bg-[#5aba5a] text-white cursor-pointer border-1 border-[#5aba5a] hover:bg-white hover:text-black duration-300 px-6 py-1 rounded-md">{isLogin? 'Logout' : 'Login'}</button>
        </div>
        <div className="flex justify-end">
          <button type="button" className="lg:hidden"><i className="fa-solid fa-bars-staggered"></i></button>
        </div>
      </div><hr />
    </>  
  )
}

export default Navbar