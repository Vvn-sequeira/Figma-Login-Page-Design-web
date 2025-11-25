import logo from './logo.svg';
import './App.css';
import NavBar from './Log-In/NavBar';
import Footer from './Log-In/Footer';
import Cubes from './Log-In/Cubes';
function App() {
  return (
    <div className='body'>
       <Cubes>
      </Cubes>
      <div className='Nav-Bar-section'>
      <NavBar></NavBar>
      </div>
      <div className='Footer-Bar-section'>
      <Footer></Footer>
      </div>
     

    </div>
  );
}

export default App;
