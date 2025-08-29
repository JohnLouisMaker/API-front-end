import { Link } from "react-router-dom";
import { FaLinkedin } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

export default function Header() {
  return (
    <header className="opacity-100">
      <nav className="pt-7 pr-7 lg:pr-12 lg:pt-10 text-white flex justify-end">
        <ul className="flex gap-7 items-center">
          <li className="text-3xl md:text-4xl lg:text-5xl">
            <Link to="/">
              <FaGithub />
            </Link>
          </li>
          <li className="text-3xl md:text-4xl lg:text-5xl">
            <Link to="/">
              <FaLinkedin />
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
