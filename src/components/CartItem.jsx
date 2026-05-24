import { useCart } from '../context/CartContext'

const CartItem = ({ item }) => {
  const {
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart()

  return (
    <div className='bg-white p-4 rounded-lg shadow flex flex-col md:flex-row justify-between items-center gap-4'>
      <div className='flex items-center gap-4'>
        <img
          src={item.image}
          alt={item.title}
          className='h-24 w-24 object-contain'
        />

        <div>
          <h2 className='font-bold text-lg'>
            {item.title}
          </h2>

          <p className='text-green-600 font-semibold'>
            ${item.price}
          </p>

          <p>
            Total: $
            {(item.price * item.quantity).toFixed(2)}
          </p>
        </div>
      </div>

      <div className='flex items-center gap-3'>
        <button
          onClick={() => decreaseQuantity(item.id)}
          className='bg-gray-300 px-3 py-1 rounded'
        >
          -
        </button>

        <span className='font-bold text-lg'>
          {item.quantity}
        </span>

        <button
          onClick={() => increaseQuantity(item.id)}
          className='bg-gray-300 px-3 py-1 rounded'
        >
          +
        </button>
      </div>

      <button
        onClick={() => removeFromCart(item.id)}
        className='bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600'
      >
        Remove
      </button>
    </div>
  )
}

export default CartItem