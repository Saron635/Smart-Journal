import { Routes, Route } from 'react-router-dom';
import Journal from './pages/Journal';
import Settings from './pages/Settings';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import JournalForm from './components/JournalForm';
const App = () => {
  return (
    <>
     
      <Routes>
        <Route path="/journal" element={<Journal />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/navbar" element={<Navbar />} />
        <Route path= '/' element= {<Home/>}></Route>
        <Route path='/login' element={<Login/>}> </Route>
        <Route path='/signup' element={<Signup/>}> </Route>
        <Route path="/journal-form" element={<JournalForm onSubmit={function (title: string, entry: string): void {
          throw new Error('Function not implemented.');
        } } />} />

      </Routes>
    </>
  );
};

export default App;
