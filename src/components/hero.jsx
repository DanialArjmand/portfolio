import { GoDownload } from "react-icons/go";
import { BsArrowRight } from "react-icons/bs";

function Hero() {
  return (
    <div className="w-full flex justify-center items-center">
      <div className="bg-[url('/images/Circuit-Primary.svg')] bg-cover bg-center bg-no-repeat w-[100vw] h-[600px]">
        <div className="py-13 px-20">
          <div className="w-[210px] h-[30px] flex justify-center items-center bg-slate-200 rounded-full border border-gray-300 text-[12px] text-black">
            <div className="w-[10px] h-[10px] rounded-full mr-2 ml-2 bg-green-400"></div>
            <p className=" mr-2">Available for new opportunities</p>
          </div>
          <h1 className="py-3 text-6xl font-bold">
            Danial <span className="text-violet-600">Arjmand</span>
          </h1>
          <p className="w-[30%] text-3xl font-medium">
            I build <span className="text-violet-600">fast, interactive</span>{" "}
            <br /> and modern web platforms.
          </p>
          <p className="w-[25%] text-base mt-5 text-[#565196]">
            Frontend Developer with a passion for creating scalable and engaging
            user experiences using React, Next.js, and modern web technologies.
          </p>
          <div className="flex gap-5 mt-7">
            <button className="w-[200px] bg-violet-600 text-white py-3 rounded-full hover:bg-violet-700 flex items-center justify-center gap-2">
              View My Projects <BsArrowRight className="w-[18] h-[18]"/>
            </button>
            <button className="w-[180px] bg-white text-black border-[2px] border-[#565196] py-3 rounded-full hover:bg-violet-100 flex items-center justify-center gap-2">
              Download CV <GoDownload className="w-[18] h-[18]"/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
