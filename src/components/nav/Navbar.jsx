import DateAndTime from "./DateAndTime";
import apple from "/navbar-icons/apple.svg";
import wifi from "/navbar-icons/wifi.svg";

const Navbar = () => {
  return (
    <nav className=" flex justify-between px-4 text-white py-1 text-sm bg-[#161616d7] backdrop-blur-lg">
      <div className=" flex gap-2 items-center">
        <div>
          <img src={apple} alt="" />
        </div>
        <div>
          <p>Hamim</p>
        </div>
        <div>
          <p>File</p>
        </div>
        <div>
          <p>Window</p>
        </div>
        <div>
          <p>Terminal</p>
        </div>
      </div>
      <div className=" flex gap-2 items-center">
        <div>
          <img src={wifi} alt="" />
        </div>
        <div>
          <DateAndTime />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
