import { KAKA, Apple, Orang, Strawberry, shawrma, burger } from "../assets";

const Gallery = () => {

  const galleryData = [
    { img: KAKA, name: "Kaka Fruit", price: "400" },
    { img: Orang, name: "Orange", price: "300" },
    { img: Apple, name: "Apple", price: "200" },
    { img: Strawberry, name: "Strawberry", price: "200" },
    { img: shawrma, name: "Shawrma", price: "200" },
    { img: burger, name: "Burger", price: "200" },
  ];


  return (
    <section className="bg-[#79443B] py-16">

      <div className="flex flex-col items-center mb-10">
        <h1 className="text-white text-4xl font-bold">
          Gallery
        </h1>

        <div className="bg-orange-400 w-[100px] h-[3px] mt-3 rounded-full"></div>
      </div>


      <div className="
        container mx-auto px-5
        grid grid-cols-1 
        md:grid-cols-2 
        lg:grid-cols-3 
        gap-8
      ">

        {galleryData.map((item) => (

          <div
            key={item.name}
            className="
              bg-white rounded-2xl 
              shadow-xl p-5
              flex flex-col items-center
              hover:-translate-y-2
              transition duration-300
            "
          >

            <img
              src={item.img}
              alt={item.name}
              className="
                w-64 h-52
                object-cover
                rounded-xl
                hover:scale-105
                transition duration-500
              "
            />


            <h2 className="text-xl font-bold mt-5">
              {item.name}
            </h2>


            <p className="text-orange-500 font-bold mt-2">
              ${item.price}
            </p>


          </div>

        ))}

      </div>

    </section>
  )
}

export default Gallery;