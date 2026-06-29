import React, { use } from 'react';
import Product from '../Product/Product';

const LatestProducts = ({ latestProductsPromise }) => {
    const products = use(latestProductsPromise);
    console.log(products)
    return (
        <div>
            <h1 className='p-10 text-4xl text-center font-semibold'>Recent <span className='text-primary'>Products</span></h1>
            <div className='grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
                {
                    products.map(product => <Product key={product._id} product={product}></Product>)
                }
            </div>
        </div>
    );
};

export default LatestProducts;