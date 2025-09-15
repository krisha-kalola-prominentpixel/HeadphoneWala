import { useNavigate, useParams } from "react-router-dom"
// import imageOfHeadphone from '../assets/imagesOfHeadphone.jpg'
import products from "../Common/products";
import { useEffect, useState } from "react";
import { FaInfoCircle, FaStar } from "react-icons/fa";

function Product() {
    const {id} =useParams();
    const navigate=useNavigate()
    type productType={
        id:number,
        name:string,
        description:string,
        imageUrl:string,
        price:number
    }
    const [pro,setPro]=useState<productType | undefined>(
        {id: 0, 
        name: "unknown",
        description: "Track your fitness, heart rate, and notifications",
        imageUrl:"not found",
        price: 0.0 }
    )

    useEffect(()=>{
         setPro(products.find((p) => p.id === +id!));
        return;
    },[id])

  return (
    <div>
        <div className="bg-white shadow rounded-2xl p-6 m-6 h-screen grid md:grid-cols-2 ">
            <img className="h-screen pb-10" src={pro?.imageUrl}/>
            <div className="p-6 ml-6">
                <button onClick={() => navigate(-1) } className="text-gray-600 bg-blue-500 text-white rounded-2xl px-4 py-2 mb-6 float-right">
            back
          </button>
                <p className="text-gray-600">brand name</p>
                <br></br>
                <h1 className="text-5xl font-bold mb-3">{pro?.name}</h1>
                <p>{pro?.description}</p>
                <br/>
                <hr className="text-gray-100"/>
                <br/>

                <div className="grid grid-cols-2">
                    <div>
                        <h2 className="text-4xl text-bold mb-2">₹ {pro?.price}</h2>
                        <p className="text-gray-800 text-xl flex">EMI from ₹ 824/month <FaInfoCircle className="text-blue-500 text-2xl"/></p>
                        <p className="text-gray-600 text-xs">Includes GST of ₹ 2,593 </p>
                    </div>

                    <div className="absolute right-30 flex items-center gap-2 text-gray-700">
                    <FaStar className="text-yellow-500 text-2xl " /> <span>5.5(6)</span>
                    </div>
                </div>
                

                <br/>
                <p className="text-gray-600 text-xl">142 audiophiles chose to buy this in the last 30 days</p>
                <br/>

                <div className="bg-gray-200 p-4 rounded-2xl">
                    DELIVERY <br/>
                    560034 | CHANGE<br/>
                    Dispatches in 24–48 hours  <br/><br/>

                    Delivery By:  <br/>
                    Mon, Sep 15th – Wed, Sep 17th  <br/><br/>

                    RETURNS & WARRANTY  <br/>
                    7 Day Replacement | 1 Year Warranty  
                </div>
                <br/>
                <div className="text-center">
                        <button 
                        className="bg-blue-500 text-center px-60 rounded-2xl h-10 text-white"
                        onClick={()=>navigate(`/AddCart/${id}`)}
                        >Add to cart</button>
                </div>
                
                
            </div>

            

        </div>
    </div>
  )
}

export default Product
