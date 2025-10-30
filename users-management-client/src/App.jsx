
import { Suspense } from 'react';
import './App.css'
import Users from './Components/Users';

function App() {
const usersPromise = fetch('http://localhost:3000/users').then(res => res.json());
    


  return (
    <>
      
      <Suspense>
        <h1>Users Management</h1>
      <Users usersPromise={usersPromise}></Users>
      </Suspense>
      
    </>
  )
}

export default App
