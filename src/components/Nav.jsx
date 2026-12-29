import './Nav.css'
import logo from '../assets/logo.png'
function Nav() {

  return (
    <nav>
        <div className='logo_and_name'>
        <img src={logo} alt="Logo"/>
        <h4>Anuboung Treats</h4>
      </div>
      <p>Freshly Made</p>
      <div className='nav_buttons'>
        <a href="">Home</a>
        <a href="">Menu</a>
        <a href="">Order</a>
      </div>
    </nav>
  )
}

export default Nav