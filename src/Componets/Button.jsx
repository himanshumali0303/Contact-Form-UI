import { FaPhoneAlt } from "react-icons/fa";
import { MdMessage, MdOutlineMail } from "react-icons/md";

const Button = () => {
  return (
    <div className="space-y-4">

      <div className="flex gap-4">

        <button className="bg-black text-white px-5 py-3 rounded flex items-center gap-2 hover:bg-gray-800">
          <MdMessage />
          VIA SUPPORT CHAT
        </button>

        <button className="bg-black text-white px-5 py-3 rounded flex items-center gap-2 hover:bg-gray-800">
          <FaPhoneAlt />
          VIA CALL
        </button>

      </div>

      <button className="border border-black w-full py-3 rounded flex justify-center items-center gap-2 hover:bg-gray-100">
        <MdOutlineMail />
        VIA EMAIL FORM
      </button>

    </div>
  );
};

export default Button;
