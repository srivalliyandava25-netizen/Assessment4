import { NavLink } from 'react-router-dom'


function Navbar({ isLoggedIn, setIsLoggedIn }) {
  return (
    <div>
        <h1 className='board'>Dash Board</h1>
       <nav>
        <NavLink to='/'>Home</NavLink>
        <NavLink to='/favourites'>Favourites</NavLink>
        <NavLink to='/login'>Login</NavLink>

         {isLoggedIn && (
       <button onClick={() => setIsLoggedIn(false)}>Logout</button>
        )}
       </nav>
       
    </div>
  )
}

export default Navbar







