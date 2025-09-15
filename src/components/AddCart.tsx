import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
// import imagesOfHeadphone from '../assets/imagesOfHeadphone.jpg'
import { FaTrash } from "react-icons/fa";
import products from "../Common/products";
import type { product } from "../Common/type";

export default function AddCart() {
    const {id}=useParams()
    const [isOpen, setIsOpen] = useState(true);
    const navigate=useNavigate()
    const [buyProduct,setBuyProduct]=useState<product[]>([])

  useEffect(() => {
  const newproduct = products.find((p) => p.id === +id!)
  if (newproduct) {
    setBuyProduct((prev) => {
      if (prev.some((p) => p.id === newproduct.id)) return prev
      return [...prev, newproduct]
    })
  }
}, [id])


  return (
    <div className="h-screen bg-gray-100 flex">
      {isOpen && (
        <div
          onClick={() => {setIsOpen(false); return navigate(-1)}}
          className="fixed inset-0 bg-black bg-opacity-25 z-40"
        ></div>
      )}

      <div
        className={`fixed top-0 right-0 h-full w-100 bg-white shadow-lg z-50 transform transition-transform duration-300 
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-4 flex justify-between items-center border-b">
          <h2 className="text-lg font-semibold">Your Cart</h2>
          <button onClick={() => {setIsOpen(false); return navigate(-1)} } className="text-gray-600">
            ✕
          </button>
        </div>
        <p className="text-center border-b-4 rounded mx-7 pb-4"><br/>Congrats! 🎉 You've unlocked all rewards!</p>
        {/* item section */}
         {buyProduct && buyProduct.map((p)=>(
            <div className="flex flex-col">
            <div className=" h-30 mt-3 grid grid-cols-2">
            <img className="w-40 h-30 object-fit rounded-xl shadow-md ml-4" src={p.imageUrl}/>
            <div className="p-4 grid grid-cols-2">
                <div>
                    <span><p className="name">{p.name}</p></span>
                    
                    <button className=" border-2 rounded-xl px-4 py-2 ">+ 1 -</button>
                </div>
                <div className="pt-2">
                    <FaTrash className="text-lg float-right" />
                    <br/>
                    <br/>
                    <span className="float-right">Rs 2312</span>
                </div>
            </div>
        </div>
         </div>
         ))}
         
        

        <div className="fixed bottom-0 mb-5">
            <hr/>
            <br/>
            <span className="text-2xl text-bold m-2">Total:</span>
            <span className="float-right text-center px-2 m-2">Rs. 2323</span>
            <br/>
            <button className="bg-blue-400 rounded px-4 h-10 w-90 ml-5">Checkout</button>
            
        </div>
      </div>
    </div>
  );
}
