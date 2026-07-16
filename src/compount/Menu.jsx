import { KAKA, Apple, Orang, Strawberry, shawrma, burger } from "../assets";

const Menu = () => {

  const menuData = [
    { img: KAKA, name: "Kaka Fruit", price: "400" },
    { img: Orang, name: "Orange", price: "300" },
    { img: Apple, name: "Apple", price: "200" },
    { img: Strawberry, name: "Strawberry", price: "200" },
    { img: shawrma, name: "Shawrma", price: "200" },
    { img: burger, name: "Burger", price: "200" },
  ];


  return (
    <section className="bg-[#536878] py-16">


      <div className="flex flex-col items-center text-white mb-10">

        <h1 className="text-4xl font-bold">
          Our Menu
        </h1>

        <div className="bg-orange-500 w-[100px] h-[3px] mt-3 rounded-full"></div>

      </div>



      <div className="
        container mx-auto px-5
        grid grid-cols-1 
        md:grid-cols-2 
        lg:grid-cols-3 
        gap-10
      ">


        {menuData.map((item)=>(

          <div
            key={item.name}
            className="
              bg-white 
              rounded-2xl 
              shadow-xl
              p-6
              flex flex-col
              items-center
              hover:-translate-y-2
              transition duration-300
            "
          >

            <img
              src={item.img}
              alt={item.name}
              className="
                w-48 h-48
                object-cover
                rounded-xl
                hover:scale-105
                transition duration-500
              "
            />


            <h3 className="text-2xl font-bold mt-5">
              {item.name}
            </h3>


            <p className="text-orange-500 font-bold text-lg mt-2">
              ${item.price}
            </p>


            <button
              className="
              mt-5
              bg-orange-500
              text-white
              px-6 py-2
              rounded-full
              hover:bg-orange-600
              transition
              "
            >
              Order Now
            </button>


          </div>

        ))}


      </div>


    </section>
  )
}

export default Menu;