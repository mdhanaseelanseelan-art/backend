import React, { useState, useEffect } from 'react'

const App = () => {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)




    useEffect(() => {

    fetch('https://fakestoreapi.com/products?limit=10')
        .then(res => res.json())
        .then(data => {
            setProducts(data)
            setLoading(false)
        })

}, [])





return (
    <div className="grid grid-cols-3 gap-5 p-5">

        {loading ? (

            // Skeleton Loading
            Array.from({ length: 10 }).map((_, index) => (
                <div key={index} className="border p-4 rounded-lg animate-pulse">
                    <div className="bg-gray-300 h-40 w-full rounded"></div>
                    <div className="bg-gray-300 h-4 w-3/4 mt-4 rounded"></div>
                    <div className="bg-gray-300 h-4 w-1/3 mt-3 rounded"></div>
                </div>
            ))

        ) : products.length === 0 ? (

            // No Products Found
            <h2 className="text-red-500 text-xl font-bold">
                No Products Found
            </h2>

        ) : (

            // Display Products
            products.map((product) => (
                <div key={product.id} className="border p-4 rounded-lg shadow">

                    <img
                        src={product.image}
                        alt={product.title}
                        className="h-40 w-full object-contain"
                    />

                    <h2 className="font-bold mt-3">
                        {product.title}
                    </h2>

                    <p className="text-green-600 font-bold mt-2">
                        ₹ {product.price}
                    </p>

                </div>
            ))

        )}

    </div>
) 

 
}

export default App