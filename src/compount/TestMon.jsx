import { eng } from "../assets";

const TestMon = () => {
  return (
    <section className="bg-[#252524] py-16">

      <div className="flex flex-col items-center text-white">

        <h1 className="text-3xl font-bold">
          Testimonials
        </h1>

        <div className="bg-orange-500 mt-3 w-[100px] h-[3px] rounded-full"></div>


        <div className="mt-10 bg-[#333332] w-[90%] md:w-[400px] p-8 rounded-2xl shadow-xl text-center hover:scale-105 duration-300">

          <img
            src={eng}
            alt="customer"
            className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-orange-500"
          />


          <p className="mt-6 text-gray-300 text-lg leading-7">
            "Amazing coffee taste and excellent service.
            I really enjoyed my experience!"
          </p>


          <div className="text-orange-400 text-2xl mt-4">
            ★★★★★
          </div>


          <h2 className="mt-4 text-xl font-bold">
            - Mohsen
          </h2>

          <span className="text-gray-400 text-sm">
            Coffee Lover
          </span>

        </div>


      </div>

    </section>
  );
};

export default TestMon;