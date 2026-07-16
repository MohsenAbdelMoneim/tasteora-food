import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#252524] text-gray-300">

      <div className="container mx-auto px-6 py-14">


        <div className="
          grid grid-cols-1
          md:grid-cols-2
          lg:grid-cols-4
          gap-10
        ">


          {/* Brand */}

          <div>

            <h2 className="text-3xl font-bold text-white">
              Bite
              <span className="text-orange-500">
                House
              </span>
            </h2>


            <p className="mt-5 leading-7 text-gray-400">
              Delicious meals made with fresh ingredients.
              Enjoy the best flavors and unforgettable
              dining experience with us.
            </p>


            <div className="flex gap-4 mt-6">

              <a
                href="#"
                className="
                bg-white/10
                p-3
                rounded-full
                hover:bg-orange-500
                hover:text-white
                transition
                "
              >
                <FaFacebookF/>
              </a>


              <a
                href="#"
                className="
                bg-white/10
                p-3
                rounded-full
                hover:bg-orange-500
                hover:text-white
                transition
                "
              >
                <FaInstagram/>
              </a>


              <a
                href="#"
                className="
                bg-white/10
                p-3
                rounded-full
                hover:bg-orange-500
                hover:text-white
                transition
                "
              >
                <FaTwitter/>
              </a>


              <a
                href="#"
                className="
                bg-white/10
                p-3
                rounded-full
                hover:bg-orange-500
                hover:text-white
                transition
                "
              >
                <FaYoutube/>
              </a>

            </div>

          </div>




          {/* Navigation */}

          <div>

            <h3 className="text-xl font-bold text-white mb-5">
              Navigation
            </h3>


            <ul className="space-y-3">

              <li className="hover:text-orange-500 transition">
                Home
              </li>

              <li className="hover:text-orange-500 transition">
                Menu
              </li>

              <li className="hover:text-orange-500 transition">
                Gallery
              </li>

              <li className="hover:text-orange-500 transition">
                Contact
              </li>

            </ul>

          </div>




          {/* Services */}

          <div>

            <h3 className="text-xl font-bold text-white mb-5">
              Services
            </h3>


            <ul className="space-y-3">

              <li>Fresh Food</li>
              <li>Fast Delivery</li>
              <li>Online Order</li>
              <li>Quality Service</li>

            </ul>

          </div>




          {/* Contact */}

          <div>

            <h3 className="text-xl font-bold text-white mb-5">
              Contact
            </h3>


            <p className="text-gray-400">
              📍 Cairo, Egypt
            </p>

            <p className="text-gray-400 mt-3">
              📞 +201096295395
            </p>

            <p className="text-gray-400 mt-3">
              ✉ info@tasteora.com
            </p>


            <button
              className="
              mt-6
              bg-orange-500
              px-6
              py-3
              rounded-full
              text-white
              hover:bg-orange-600
              transition
              "
            >
              Order Now
            </button>

          </div>


        </div>




        {/* Bottom */}

        <div className="
          border-t
          border-gray-700
          mt-12
          pt-6
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
        ">


          <p className="text-gray-400">
            © 2026 Tasteora. All Rights Reserved.
          </p>


          <a
            href="#"
            className="
            mt-5
            md:mt-0
            bg-orange-500
            p-3
            rounded-full
            hover:scale-110
            transition
            "
          >
            <FaArrowUp className="text-white"/>
          </a>


        </div>


      </div>

    </footer>
  )
}

export default Footer;