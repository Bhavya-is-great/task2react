import React, { useState } from 'react';
import Signup from './signup/Signup.jsx';
import Login from './login/Login.jsx';

const App = () => {
  const [page, setPage] = useState(false);
  return (
    <main>
      {page ? <Login setPage={setPage} /> : <Signup setPage={setPage} />}
    </main>
  )
}

export default App
