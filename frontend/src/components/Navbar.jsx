import { Link } from 'react-router-dom';
import { FaCarSide } from 'react-icons/fa';

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-md sticky top-0 z-50 px-4 sm:px-8">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost normal-case text-xl flex items-center gap-2">
          <FaCarSide className="text-primary text-2xl" />
          <span className="font-bold text-primary tracking-wide">Ayan's Auto</span>
        </Link>
      </div>
      <div className="flex-none hidden sm:flex space-x-2">
        <Link to="/" className="btn btn-ghost">Home</Link>
        <Link to="/sold" className="btn btn-ghost">Sold Cars</Link>
        <Link to="/create" className="btn btn-primary text-white shadow-lg hover:shadow-xl transition-all">Sell Car</Link>
      </div>
      {/* Mobile drop-down */}
      <div className="flex-none sm:hidden dropdown dropdown-end">
        <label tabIndex={0} className="btn btn-ghost btn-circle">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
        </label>
        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 font-medium">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/sold">Sold Cars</Link></li>
          <li><Link to="/create" className="text-primary font-bold">Sell Car</Link></li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
