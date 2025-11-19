import logo from './logo.svg';
import './App.css';
import NavBar from './Log-In/NavBar';
import Footer from './Log-In/Footer';
function App() {
  return (
    <div className='body'>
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
