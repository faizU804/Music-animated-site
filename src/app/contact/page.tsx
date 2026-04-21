import React from "react";
import { Meteors } from "@/components/ui/meteors";

function page() {

  // globe data that we initilize for getting realtime values 
      
  // ends here 
  return (
    <div className="relative pt-30 w-auto">
      <Meteors number={20} />
      <div className="flex flex-col gap-4 justify-center items-center p-20">
        <h1 className="text-6xl font-extrabold font-mono hover:text-cyan-400 transition-colors duration-500 ease-in-out">
          Contact Us
        </h1>
        <p className="text-center hover:text-blue-400 transition-colors duration-500 ease-in-out">
          We are here to help you our course guidelines, programs or events.
          Reach out lets us know how we insist you in your journey and make you
          feel good about our services{" "}
        </p>
        {/* <label className='bg-gray-600 w-[30rem] p-4 rounded-2xl' htmlFor="#"></label> */}
        <input
          className="bg-gray-600 w-[30rem] p-4 rounded-2xl"
          placeholder="Enter you email..."
        />
        <textarea
          name=""
          id=""
          placeholder="Enter Your text..."
          className="bg-gray-600 w-[30rem] p-4 rounded-2xl"
        ></textarea>
        {/* <button className='text-center font-bold  p-2 hover:text-red-400 hover:bg-white hover:rounded-4xl hover:ease-in-out hover:duration-200 transition-colors duration-500 ease-in-out'>Send Messages</button> */}
        <button
          className="text-center font-bold p-2
  hover:text-red-400 hover:bg-white hover:rounded-4xl
  transition-all duration-300 ease-in-out
  hover:scale-90"
        >
          Send Messages
        </button>
      </div>
      {/* here we do over animation of background as well as contact form */}
    </div>
  );
}

export default page;
