import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../AuthContext/AuthContext';
import Swal from 'sweetalert2';

const MyBids = () => {
    const [ bids, setBids ] = useState([]);
    const { user } = useContext(AuthContext)
    useEffect(() => {
        if (user?.email) {
            fetch(`http://localhost:3000/bids?email=${user.email}`)
                .then(res => res.json())
                .then(data => {
                    console.log(data);
                    setBids(data)
                })
        }
    }, [ user?.email ])

    // handle bids remove
    // handle bids remove
    const handleBidRemove = (_id) => {
        console.log(_id)
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed)
                console.log('now delete')
            fetch(`http://localhost:3000/bids/${_id}`, {
                method: "DELETE",
            })
                .then(res => res.json())
                .then(data => {
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                                });
                            }
                        const remainingBids = bids.filter(bid => bid._id !== _id);
                        setBids(remainingBids)
                        console.log("Deleted Successfully", data);
                    });

            //
        });
    }
    return (
        <div className='max-w-7xl m-auto flex justify-center  bg-gray-100'>
            <div >
                <h1 className='text-4xl font-bold m-10 text-center'>My Bids: <span className='text-primary'>{bids.length}</span></h1>
                <thead className='bg-gray-50'>
                    <tr >
                        <th className='p-3'>SL No.</th>
                        <th className='p-3'>Buyer Name</th>
                        <th className='p-3'>Buyer Email</th>
                        <th className='p-3'>Bid Price</th>
                        <th className='p-3'>Status</th>
                        <th className='p-3'>Actions</th>
                    </tr>
                </thead>
                <tbody className='bg-base-100 p-5'>
                    {
                        bids.map((bid, index) =>

                            <tr>
                                <td className='p-3'>
                                    {index + 1}
                                </td>

                                <td className='p-3'>
                                    <div className="flex  items-center gap-6">

                                        <img className="mask mask-squircle h-12 w-12"
                                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                                            alt="Avatar Tailwind CSS Component" />
                                        <h1>{bid.buyer_name}</h1>

                                    </div>
                                </td>
                                <td className='p-3'>
                                    <h1>{bid.buyer_email}</h1>
                                </td>
                                <td className='p-3'>
                                    {bid.bid_price}
                                </td>
                                <td className='p-3 '>
                                    {
                                        bid.status == "panding" ?
                                            <span className='badge badge-warning '>{bid.status}</span> :
                                            <span className=' badge badge-success  p-2 text-white rounded-2xl'>{bid.status}</span>


                                    }
                                </td>
                                <th className='p-3'>
                                    <button onClick={() => handleBidRemove(bid._id)} className="btn border border-red-500 btn-ghost btn-xs text-red-600">Remove Bid</button>
                                </th>
                            </tr>
                        )
                    }
                </tbody>
            </div>

        </div>
    );
};

export default MyBids;