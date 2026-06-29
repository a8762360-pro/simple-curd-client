import React from 'react';
import { Link } from 'react-router';

const Product = ({ product }) => {
    const { image, price_max, price_min, title, _id } = product
    return (
        <div className="card bg-base-100 shadow-sm">
            <figure className="p-4 h-60 w-90 text-center items-center ">
                <img
                    src={image}
                    alt="Shoes"
                    className="rounded-xl" />
            </figure>
            <div className="card-body ">
                <h2 className="card-title">{title}</h2>
                <p>$ {price_min} - {price_max}</p>
                <div className="card-actions">
                    <Link to={`/productDetails/${_id}`} className="btn btn-primary w-full">View Details</Link>
                </div>
            </div>
        </div>
    );
};

export default Product;