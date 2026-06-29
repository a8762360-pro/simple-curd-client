import React, { Suspense } from 'react';
import { FaSearch } from 'react-icons/fa';
import LatestProducts from '../LatestProducts/LatestProducts';

const latestProductsPromise = fetch('http://localhost:3000/latest-products')
    .then(res => res.json())

const Home = () => {
    return (
        <div>
            <div className='p-20 pri-bg'>
                <h1 className='text-center mb-4 font-bold text-5xl'>Deal your <span className='text-primary'>Products</span> <br />
                    in a <span className='text-primary'>Smart</span> way !</h1>
                <p className='text-primary text-center p-3'>SmartDeals helps you sell, resell, and shop from trusted local sellers — all in one place!</p>
                <div className='flex mt-2 justify-center'>
                    <input placeholder='search For Products, Categoriees...' className='bg-white p-2 px-5 font-semibold  w-80 text-primary rounded-l-2xl' type="text" />
                    <button className='p-3 bg-primary text-white rounded-r-2xl'><FaSearch /></button>
                </div>
                <div className='felx justify-center m-5 items-center text-center'>
                    <button className='border mr-3 p-2 rounded-md border-primary'>Watch All Products</button>
                    <button className='border p-2 rounded-md border-primary'>Post an Product</button>
                </div>
            </div>
            <Suspense fallback={<span className="loading flex justify-center items-center loading-dots loading-xl"></span>}>
                <LatestProducts latestProductsPromise={latestProductsPromise}></LatestProducts>
            </Suspense>
        </div>
    );
};

export default Home;