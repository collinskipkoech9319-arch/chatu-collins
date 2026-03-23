import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Makepayement from './components/Makepayement';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <header className="App-header">
        <h1>Godwins Electronics</h1>
      </header>
      <Routes>
        <Route path='/signup' element = {<Signup />} />
        <Route path='/signin' element = {<Signin />} />
        <Route path='/addproduct' element = {<Addproduct />} />
        <Route path='/' element = {<Getproduct />} />
        <Route path='/makepayment' element = {<Makepayement />} />
      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;
