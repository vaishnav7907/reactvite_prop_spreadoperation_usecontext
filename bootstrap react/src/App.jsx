import { useState } from 'react'
import Bootstraap from './components/Bootstraap'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Route, Routes }  from 'react-router-dom'
import Usenavigate from './components/Usenavigate';
import Arrayprops from './components/Arrayprops';
import Arrayprpschild from './components/Arrayprpschild';
import Objectprop from './components/Objectprop';
import Usecontexttt from './components/Usecontexttt';
import Spreadoperationtest from './components/Spreadoperationtest';

import Formm from './components/Formm';
import Formss from './components/Formss';
import Formsspost from './components/Formsspost';


function App() {
  const [count, setCount] = useState()

  return (
    <div>

      {/* <BrowserRouter>
        <Routes>
          <Route path='/' element={<Bootstraap/>}/> */}
          {/* <Route path='/hghghgg' element={<Bootstraap/>}/> */}

          {/* <Route path="/http/:name" element={<Usenavigate/>}/> */}



        {/* </Routes>
      </BrowserRouter> */}
      



    {/* <Usecontexttt/> */}


      {/* <Bootstraap/> */}

      {/* <Arrayprops/> */}
      {/* <Arrayprpschild/> */}

      {/* <Objectprop/> */}

      {/* <Formm/> */}

      {/* <Spreadoperationtest/> */}
      {/* <Formss/> */}
      <Formsspost/>
    </div>
  )
}

export default App
