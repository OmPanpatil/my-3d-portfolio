import { Route, BrowserRouter as Router, Routes} from 'react-router-dom';
// import React from 'react';
import { Home, About, Projects, Contact} from './pages';
import Navbar from './components/Navbar';

const App = () => {
  return (
    // <div>
    //     <h1 class="text-3xl font-bold underline text-red-500">Hello world!</h1>
    // </div>
    // <div>App</div>
    <main className = "bg-slate-300/20">
        <Router>
            <Navbar/>
            <Routes>
                <Route path ="/" element={<Home/>}/>
                <Route path ="/about" element={<About/>}/>
                <Route path ="/Projects" element={<Projects/>}/>
                <Route path ="/Contact" element={<Contact/>}/>
            </Routes>
        </Router>
    </main>
  )
}

export default App