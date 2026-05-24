import { useCart } from '../context/CartContext'

const ProductCard = ({ product }) => {
  const { cartItems, addToCart, removeFromCart } = useCart()

  const isInCart = cartItems.find(
    (item) => item.id === product.id
  )

  return (
    <div className='bg-white rounded-lg shadow-lg p-4 flex flex-col'>
      <img
        src={product.image}
        alt={product.title}
        className='h-48 object-contain mb-4'
      />

      <h2 className='font-bold text-lg mb-2'>
        {product.title}
      </h2>

      <p className='text-gray-600 text-sm mb-3 line-clamp-3'>
        {product.description}
      </p>
        <h3 className='text-xl font-bold text-green-600 mb-4'>
        ${product.price}
      </h3>

      {isInCart ? (
        <button
          onClick={() => removeFromCart(product.id)}
          className='bg-red-500 text-white py-2 rounded hover:bg-red-600'
        >
          Remove From Cart
        </button>
      ) : (
        <button
          onClick={() => addToCart(product)}
          className='bg-blue-500 text-white py-2 rounded hover:bg-blue-600'
        >
          Add To Cart
        </button>
      )}
    </div>
  )
}

export default ProductCard