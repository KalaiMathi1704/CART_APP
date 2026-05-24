import { useCart } from '../context/CartContext'
import CartItem from '../components/CartItem'

const Cart = () => {
  const { cartItems } = useCart()

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const discount = totalPrice * 0.1

  const finalPrice = totalPrice - discount
   return (
    <div className='p-5'>
      <h1 className='text-3xl font-bold mb-5'>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <h2 className='text-xl'>Your cart is empty</h2>
      ) : (
        <div>
          <div className='space-y-4'>
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className='bg-white shadow-lg p-5 mt-8 rounded-lg'>
            <h2 className='text-xl font-bold mb-2'>Price Details</h2>

            <p className='mb-2'>
              Total Price: ${totalPrice.toFixed(2)}
            </p>

            <p className='mb-2 text-green-600'>
              Discount (10%): -${discount.toFixed(2)}
            </p>

            <h2 className='text-2xl font-bold'>
              Final Price: ${finalPrice.toFixed(2)}
            </h2>
          </div>
        </div>
      )}
  </div>
  )
}

export default Cart