import Navbar from "./components/Navbar";
import Intro from "./components/intro/Intro";
import Skills from "./components/skills/Skills";
import ImageCard from "./components/Imagecard/ImageCard"

import  Contacts from'./components/contacts/Contact'
import Footer from "./components/contacts/Footer/Footer";


function App() {
  return (
    <div className="App">
      <Navbar/>
      <Intro/>
      <Skills/>
      <ImageCard/>
      
      {/* <ImageCard/> */}
      {/* <Works/> */}
      <Contacts/>
      
      <Footer/>
    </div>
  );
}

export default App;
