import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm px-5">
      {/* kiri */}
      <div className="flex-1">
        <Link to="/" className="text-2xl font-bold text-primary">
          CariKerja
        </Link>
      </div>

      {/* desktop menu */}
      <div className="hidden md:flex gap-5">
        <Link to="/" className="hover:text-primary">
          Beranda
        </Link>

        <Link to="/job-vacancy" className="hover:text-primary">
          Lowongan
        </Link>

        <Link to="/about" className="hover:text-primary">
          About
        </Link>
      </div>

      {/* mobile dropdown */}
      <div className="dropdown dropdown-end md:hidden">
        <div tabIndex={0} role="button" className="btn btn-ghost">
          ☰
        </div>

        <ul
          tabIndex={0}
          className="menu dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
        >
          <li>
            <Link to="/">Beranda</Link>
          </li>

          <li>
            <Link to="/job-vacancy">Lowongan</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
