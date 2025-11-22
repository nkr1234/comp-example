import logo from './logo.svg';
import './App.css';
import NavBar from './components/NavBar';
import ProductCart from './components/ProductCart';
import ProductSummary from './components/ProductSummary';
import Footer from './components/Footer';
import ProductCard from './components/ProductCart';

function App() {
  return (
    <div className="App">
      <NavBar/>
      <div className="row">
     
      <ProductCard title="Laptop" imagePath="https://images.pexels.com/photos/18105/pexels-photo.jpg/" 
      price="120000" description="ASUS is the good lapttop"/>
    <ProductCard title="Laptop" imagePath="https://images.pexels.com/photos/18105/pexels-photo.jpg/" 
      price="120000" description="ASUS is the good lapttop"/>
       <ProductCard title="Laptop" imagePath="https://images.pexels.com/photos/18105/pexels-photo.jpg/" 
      price="120000" description="ASUS is the good lapttop"/>
       </div>
           <Footer/>
    </div>
  );
}

export default App;
