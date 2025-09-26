import './App.css'
import Navbar from './components/Navbar/Navbar'
import Banner from './components/Banner/Banner'
import { useState } from 'react'

function App() {
  const [inProgress, setInProgress] = useState(0);
  const [resolved, setResolved] = useState(0);

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4">
        <div className="mt-11">
          <Banner inProgress={inProgress} resolved={resolved} />
        </div>
      </main>
    </>
  );
}

export default App;
