import { useState } from "react";
import Button from "./Button";
import Heroimg from "./Heroimg";

const ContactForm = () => {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [text, setText] = useState("")

  const [formData,setFormData] = useState({
  name:"",
  email:"",
  message:""
});


  return (
    <div className="max-w-7xl mx-auto px-6 mt-12">

      <div className="grid md:grid-cols-2 gap-12 items-center">

     
        <div>

          <Button />

          <form className="mt-8 space-y-5">

            <div>
              <label className="block font-medium mb-2">
                Name
              </label>

              <input
                type="text"
                placeholder="Enter Name"
                className="w-full border p-3 rounded"
                onChange={(e)=> setName(e.target.value)}
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter Email"
                className="w-full border p-3 rounded"
                onChange={(e)=>setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Message
              </label>

              <textarea
                rows="5"
                placeholder="Enter Message"
                className="w-full border p-3 rounded"
                onChange={(e)=>setText(e.target.value)}
              ></textarea>
            </div>

            <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800">
              Submit
            </button>

          </form>

        </div>

        <Heroimg />

      </div>

    </div>
  );
};

export default ContactForm;