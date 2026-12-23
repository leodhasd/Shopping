import './App.css';
import Header, { Footer } from './Header';
import { Route, Routes } from 'react-router-dom';
import Shop from './Shop';
import Catogory from './Catogory';
import Home from './Home';
import Product from './Product'
import Login from './Login';
import Cart from './Cart';
import Likes from './Likes';

function App() {
  return (
    <div className="App">
      <Header/>
      <main className="main-content">
        <Routes>
          <Route path='/shop' element={<Shop/>}/>
          <Route path='/cato' element={<Catogory/>}/>
          <Route path='/home' element={<Home/>}/>
          <Route path='/addPro' element={<Product/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path="/cart" element={<Cart />} />
          <Route path="/likes" element={<Likes />} />
        </Routes>
      </main>
      <Footer/>
    </div>
  );
}

export default App;
