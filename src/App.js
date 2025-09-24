import logo from './logo.svg';
import './App.css';
import {Layout} from 'antd';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Partners from './components/Partners';
import Services from './components/Services';
import CardServices from './components/Card-Services';
import Different from './components/Different';
import DifferentCards from './components/Different-cards';
import About from './components/About';
function App() {
  return (
    <div className="App">
      <Layout flex={1}>
     <Navbar/>
     <Hero/>
     <Partners/>
     <Services/>
     <CardServices />
     <Different/>
     <DifferentCards/>
     <About/>
     </Layout>
    </div>
  );
}

export default App;
