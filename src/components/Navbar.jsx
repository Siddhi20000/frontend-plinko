import { RxHamburgerMenu } from "react-icons/rx";
import { Button } from "./ui";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="bg-white z-50 border-gray-200 border-b shadow-lg">

        <div className="hidden w-full md:block md:w-auto" id="navbar-default">
          <Button
            className="bg-transparent mx-4 hover:bg-black"
            onClick={() => navigate("/simulation")}
          >
            Simulation
          </Button>

          <Button
            className="bg-transparent mx-4 hover:bg-black"
            onClick={() => navigate("/game")}
          >
            Game
          </Button>
        </div>
      {/* </div> */}
    </nav>
  );
};

