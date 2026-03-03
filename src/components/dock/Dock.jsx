import "./Dock.css";

import calender from "/doc-icons/calender.svg";
import github from "/doc-icons/github.svg";
import cli from "/doc-icons/cli.svg";
import link from "/doc-icons/link.svg";
import spotify from "/doc-icons/spotify.svg";
import mail from "/doc-icons/mail.svg";
import note from "/doc-icons/spotify.svg";
import pdf from "/doc-icons/pdf.svg";

const Dock = () => {
  return (
    <footer
      className="flex justify-center items-center absolute bottom-4 left-1/2 -translate-x-1/2 gap-3
                   bg-white/20 backdrop-blur-lg border border-white/30 rounded-xl px-3 py-2 shadow-lg"
    >
      <div className="flex gap-2">
        {/* GitHub */}
        <div className="icon p-2 rounded flex items-center justify-center aspect-square bg-gray-800">
          <img src={github} alt="GitHub" />
        </div>

        {/* Calendar - gradient */}
        <div className="icon p-2 rounded flex items-center justify-center aspect-square bg-gradient-to-b from-blue-500 to-blue-700">
          <img src={calender} alt="Calendar" />
        </div>

        {/* CLI */}
        <div className="icon p-2 rounded flex items-center justify-center aspect-square bg-gray-800">
          <img src={cli} alt="CLI" />
        </div>

        {/* Link */}
        <div className="icon p-2 rounded flex items-center justify-center aspect-square bg-purple-500">
          <img src={link} alt="Link" />
        </div>

        {/* Mail - gradient */}
        <div className="icon p-2 rounded flex items-center justify-center aspect-square bg-gradient-to-b from-blue-500 to-blue-700">
          <img src={mail} alt="Mail" />
        </div>

        {/* Note */}
        <div className="icon p-2 rounded flex items-center justify-center aspect-square bg-gradient-to-b from-yellow-500 to-yellow-600">
          <img src={note} alt="Note" />
        </div>

        {/* PDF - gradient */}
        <div className="icon p-2 rounded flex items-center justify-center aspect-square bg-gradient-to-b from-red-400 to-red-600">
          <img src={pdf} alt="PDF" />
        </div>

        {/* Spotify */}
        <div className="icon p-2 rounded flex items-center justify-center aspect-square bg-green-600">
          <img src={spotify} alt="Spotify" />
        </div>
      </div>
    </footer>
  );
};

export default Dock;
