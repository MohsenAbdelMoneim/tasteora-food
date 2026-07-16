import Home from "./compount/Home"
import NavBar from "./compount/NavBar"
import Menu from "./compount/Menu"
import './index.css'
import Gallery from "./compount/Gallery"
import TestMon from "./compount/TestMon"
import Slider from "./compount/Slider"
import Footer from "./compount/Footer"
const App = () => {
  return (
    <div>
      <NavBar />
<Home />
<Menu />
<Gallery />
<TestMon />
<Slider />
<Footer />
    </div>
  )
}

export default App