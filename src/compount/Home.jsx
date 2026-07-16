const Home = () => {
  return (
    <section className="
      bg-[#252524]
      min-h-screen
      flex items-center
      py-20
    ">

      <div className="
        container mx-auto
        px-6
        grid grid-cols-1
        md:grid-cols-2
        gap-10
        items-center
      ">


        {/* Text */}

        <div className="text-white flex flex-col gap-5">

          <h1 className="
            text-5xl 
            md:text-6xl
            font-bold
            leading-tight
          ">
            Delicious Food
            <span className="text-orange-500">
              {" "}Made With Love
            </span>
          </h1>


          <p className="
            text-gray-300
            text-lg
            leading-8
          ">
            Enjoy fresh and tasty meals prepared with the
            best ingredients. From burgers to desserts,
            we bring you amazing flavors and unforgettable
            dining experiences.
          </p>



          <div className="flex gap-5 mt-5">

            <button
              className="
              bg-orange-500
              text-white
              px-8 py-3
              rounded-full
              hover:bg-orange-600
              transition
              "
            >
              Order Now
            </button>


            <button
              className="
              border
              border-white
              text-white
              px-8 py-3
              rounded-full
              hover:bg-white
              hover:text-black
              transition
              "
            >
              View Menu
            </button>

          </div>


        </div>




        {/* Image */}

        <div className="flex justify-center">

          <div className="
            w-80 h-80
            md:w-96 md:h-96
            rounded-full
            bg-orange-500
            p-3
          ">

            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              alt="Food"
              className="
                w-full
                h-full
                object-cover
                rounded-full
              "
            />

          </div>

        </div>



      </div>

    </section>
  )
}

export default Home;