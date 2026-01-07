import { BrowserRouter, Route, Routes } from "react-router-dom"
import About from "./components/About"
import Home from "./components/Home"
import Master from "./components/Master"
import Layout from "./components/Layout"
import Contact from "./components/contact"
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Master />} />
          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="master" element={<Master />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
export default App