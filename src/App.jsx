import Header from './components/Header';
import "./App.css"
import Product from "./components/Product.jsx";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import CartList from "./components/CartList.jsx";

function App() {


  return (
    <>
        <BrowserRouter>
            <Header />
        <Routes>
            <Route path="/" element={<Product/>} />
            <Route path="/cart" element={<CartList/>} />
        </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
