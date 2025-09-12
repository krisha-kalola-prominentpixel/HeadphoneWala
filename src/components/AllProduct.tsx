import products from '../Common/products'
import imageOfHeadphone from '../assets/imagesOfHeadphone.jpg'
import { useNavigate } from 'react-router-dom'

function AllProduct() {
    const navigate=useNavigate()
  return (
      <div className="bg-white shadow rounded-2xl p-6 grid grid-cols-4 gap-3">
            {products.map((p)=>(
                <div className="bg-black p-4 rounded-xl text-m text-white">
                <h2 className='text-xl text-white text-center font-bold'>{p.name}</h2>
                <br></br>
                <img className="w-100"  src={imageOfHeadphone}/>
                <br/>
                <p className=''>{p.description}</p>
                <p>Rs. {p.price}</p>
                <br/>
                <button className='bg-white text-black rounded-xl  p-2 mr-4'
                onClick={()=>navigate(`/AddCart/${p.id}`)}
                > Add to cart </button>

                <button className='bg-white text-black rounded-xl  p-2'
                onClick={()=>navigate(`/Product/${p.id}`)}
                >View More </button>
          </div>
            ))}
          
          
        </div>
   
  )
}

export default AllProduct
