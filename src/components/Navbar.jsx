import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const { cartItems } = useCart()

  return (
    <nav className='bg-blue-600 text-white p-4 flex justify-between items-center'>
      <Link to='/' className='text-2xl font-bold'>
        Fake Store
      </Link>

      <Link to='/cart' className='text-lg font-semibold'>
        Cart ({cartItems.length})
      </Link>
    </nav>
  )
}

export default Navbar