import { use, useContext, useEffect, useRef, useState } from "react";
import { FaArrowLeft, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { Link, useLoaderData } from "react-router";
import { AuthContext } from "../AuthContext/AuthContext";
import Swal from "sweetalert2";

// const bidsPromise = fetch('http://localhost:3000/bids').then(res => res.json())
const ProductDetails = () => {
    const product = useLoaderData();
    const { _id: productId } = product;
    const [ bids, setBids ] = useState([]);
    const { user, bidsUser, setBidsUser } = useContext(AuthContext)
    // const bids = use(bidsPromise)
    // console.log(bids)
    const Modalref = useRef(null);

    const { title, category, image, price_min, price_max, description, condition, usage, location, seller_name, seller_image, seller_contact, email, status, created_at, _id,
    } = product;

    useEffect(() => {
        fetch(`http://localhost:3000/products/bids/${productId}`)
            .then(res => res.json())
            .then(data => {
                console.log('bids products', data)
                setBids(data)
                console.log(data)
            })
    }, [ productId ])

    const handleModal = () => {
        Modalref.current.showModal()
    }

    const handleBidSubmit = (e) => {
        e.preventDefault()
        const name = e.target.name.value;
        const email = e.target.email.value;
        const bid = e.target.bid.value;
        console.log(name, email, bid);
        const newBid = {
            product: productId,
            buyer_name: name,
            buyer_email: email,
            buyer_image: user?.photoURL,
            bid_price: bid,
            status: 'panding'
        }

        fetch('http://localhost:3000/bids', {
            method: "POST",
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newBid)
        })
            .then(res => res.json())
            .then(data => {
                console.log('after placing bid', data)
                if (data.insertedId) {
                    newBid._id = data.insertedId;
                    const newBids = [...bids, newBid];
                    newBids.sort((a,b) => b.bid_price - a.bid_price)
                    setBids(newBids)
                    Modalref.current.close();
                    Swal.mixin({
                        toast: true,
                        position: "top-end",
                        showConfirmButton: false,
                        timer: 3000,
                        timerProgressBar: true,
                        didOpen: (toast) => {
                            toast.onmouseenter = Swal.stopTimer;
                            toast.onmouseleave = Swal.resumeTimer;
                        }
                    }).fire({
                        icon: "success",
                        title: "your bit has been plached"
                    });
                }
            })
    }

    return (
        <div className="max-w-7xl mx-auto px-5 py-10">
            <h1>{bidsUser}</h1>
            <div className="grid lg:grid-cols-2 gap-8">
                {/* Left Side */}
                <div>
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-[450px] object-cover rounded-xl border"
                    />

                    <div className="bg-white shadow rounded-xl mt-6 p-6">
                        <h2 className="text-2xl font-bold mb-5">
                            Product Description
                        </h2>

                        <div className="grid grid-cols-2 gap-5 text-sm mb-5">
                            <p>
                                <span className="font-semibold text-purple-600">
                                    Condition:
                                </span>{" "}
                                {condition}
                            </p>

                            <p>
                                <span className="font-semibold text-purple-600">
                                    Usage:
                                </span>{" "}
                                {usage}
                            </p>
                        </div>

                        <hr className="mb-5" />

                        <p className="text-gray-600 leading-8">
                            {description}
                        </p>
                    </div>
                </div>
                {/* Right Side */}
                <div>
                    <Link to="/" className="flex items-center gap-2 text-gray-600 hover:text-purple-600 mb-4">
                        <FaArrowLeft />
                        Back To Products
                    </Link>

                    <h1 className="text-4xl font-bold">
                        {title}
                    </h1>

                    <span className="inline-block mt-3 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                        {category}
                    </span>

                    {/* Price */}
                    <div className="bg-white shadow rounded-xl p-6 mt-5">
                        <h2 className="text-4xl font-bold text-green-600">
                            ${price_min} - ${price_max}
                        </h2>

                        <p className="text-gray-500">
                            Price starts from
                        </p>
                    </div>

                    {/* Product Details */}
                    <div className="bg-white shadow rounded-xl p-6 mt-5">
                        <h2 className="text-2xl font-bold mb-5">
                            Product Details
                        </h2>

                        <p className="mb-2">
                            <strong>Product ID:</strong> {_id}
                        </p>

                        <p>
                            <strong>Posted:</strong>{" "}
                            {new Date(created_at).toLocaleDateString()}
                        </p>
                    </div>

                    {/* Seller Information */}
                    <div className="bg-white shadow rounded-xl p-6 mt-5">
                        <h2 className="text-2xl font-bold mb-5">
                            Seller Information
                        </h2>

                        <div className="flex items-center gap-4">
                            <img
                                src={seller_image}
                                alt={seller_name}
                                className="w-16 h-16 rounded-full object-cover"
                            />

                            <div>
                                <h3 className="font-semibold text-lg">
                                    {seller_name}
                                </h3>

                                <p className="text-gray-500 text-sm">
                                    {email}
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 space-y-3">

                            <p className="flex items-center gap-2">
                                <FaMapMarkerAlt className="text-purple-600" />
                                {location}
                            </p>

                            <p className="flex items-center gap-2">
                                <FaPhoneAlt className="text-purple-600" />
                                {seller_contact}
                            </p>

                            <p>
                                <strong>Status:</strong>{" "}
                                <span
                                    className={`px-3 py-1 rounded-full text-white text-sm ${status === "available"
                                        ? "bg-green-500"
                                        : status === "sold"
                                            ? "bg-red-500"
                                            : "bg-yellow-500"
                                        }`}
                                >
                                    {status}
                                </span>
                            </p>
                        </div>
                    </div>

                    <button onClick={handleModal} className="w-full mt-6 py-4 rounded-lg text-white text-lg font-semibold btn-bg">
                        I Want Buy This Product
                    </button>
                    {/* Open the modal using document.getElementById('ID').showModal() method */}
                    <dialog ref={Modalref} className="modal modal-bottom sm:modal-middle">
                        <div className="modal-box">
                            <h3 className="font-bold text-lg">Give Seller Your Offered Price</h3>
                            <form onSubmit={handleBidSubmit}>
                                <fieldset className="fieldset">
                                    <label className="label">Byer Name</label>
                                    <input type="text" name="name" className="input" required readOnly defaultValue={user?.displayName} />

                                    <label className="label">Byer email</label>
                                    <input type="email" name="email" className="input" required readOnly defaultValue={user?.email} />

                                    <label className="label">Buyer Image URL</label>
                                    <input type="text" name="image" className="input" placeholder="https://...your_img_url" />

                                    <label className="label">Place your Price</label>
                                    <input type="number" name="bid" className="input" required placeholder="e.g. Artisan Roasters" />

                                    <label className="label">Contact Info</label>
                                    <input type="number" name="contact" className="input" placeholder="e.g. +1-555-1234" />

                                    <input type="submit" className="btn btn-bg text-white" value="submit" />
                                </fieldset>
                            </form>
                            <div className="modal-action">
                                <form method="dialog">
                                    {/* if there is a button in form, it will close the modal */}
                                    <button className="btn">Close</button>
                                </form>
                            </div>


                        </div>
                    </dialog>

                </div>
            </div>
            <div className="mt-10">
                <h1 className="text-3xl">Bids for this products <span className="text-primary">{bids.length}</span></h1>
                <div className="overflow-x-auto mt-6">
                    <table className="table">
                        {/* head */}
                        <thead >
                            <tr >
                                <th>SL No.</th>
                                <th>Buyer Name</th>
                                <th>Buyer Email</th>
                                <th>Bid Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                bids.map((bid, index) =>

                                    <tr>
                                        <td>
                                            {index + 1}
                                        </td>

                                        <td>
                                            <div className="flex  items-center gap-6">

                                                        <img className="mask mask-squircle h-12 w-12"
                                                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                                                            alt="Avatar Tailwind CSS Component" />
                                                    <h1>{bid.buyer_name}</h1>

                                            </div>
                                        </td>
                                        <td>
                                            <h1>{bid.buyer_email}</h1>
                                        </td>
                                        <td>
                                            {bid.bid_price}
                                        </td>
                                        <th>
                                            <button className="btn btn-ghost btn-xs text-green-600">Accept Offer</button>
                                            <button className="btn btn-ghost btn-xs text-red-600">Reject  offer</button>
                                        </th>
                                    </tr>
                                )
                            }
                        </tbody>


                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;