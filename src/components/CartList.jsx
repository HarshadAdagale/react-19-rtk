import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from "react-redux";
import {clearAllItems, removeItem} from "../redux/slice.js";
import {useNavigate} from "react-router-dom";

const CartList = () => {

    const cartSelector = useSelector((state) => state.cart.items);

    const dispatch = useDispatch()
    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState(cartSelector)

    useEffect(() => {
        setCartItems(cartSelector)
    },[cartSelector])

    const manageQuantity = (id, q) => {
        let quantity = parseInt(q) ? parseInt(q) : 1;
        const cartTempItems = cartSelector.map((item) => {
            return item.id === id ? { ...item, quantity } : item;
        });
        setCartItems(cartTempItems);
    }

    const handlePlaceOrder = () => {
        localStorage.clear()
        dispatch(clearAllItems())
        alert("Order successfully placed")
        navigate('/')
    }

    return (
        <>
            <div className="cart-container">
                <div className="cart-header">
                    <h2>Your Cart Items:</h2>
                    <span>{cartItems.length} items</span>
                </div>
                {cartItems.length > 0 ?
                    cartItems.map((item) => (
                    <div className="cart-item" key={item.id}>
                        <div className="item-info">
                            <img src={item.thumbnail} alt="thumbnail" />
                            <div className="item-details">
                                <h4>{item.title}</h4>
                                <p>{item.brand}</p>
                            </div>
                        </div>
                        <div className="item-actions">
                            <div style={{display: "flex"}}>
                                <input onChange={
                                    (e) => {
                                        manageQuantity(item.id, e.target.value);
                                    }}
                                       value={item.quantity ? item.quantity : 1}
                                       style={{margin: "15px"}} type="number" placeholder="Enter Quantity"/>
                                <div>
                                    <span className="price">{(item.quantity ? item.price * item.quantity: item.price).toFixed(2)}
                                    </span>
                                    <button onClick={(e) => {
                                        dispatch(removeItem)
                                    }} className="btn remove-button">Remove</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )
                    ): null}
            <div className="cart-footer">
                Total : ${(cartItems.reduce((sum, item) => item.quantity ? sum + item.price * item.quantity : sum + item.price, 0)).toFixed(2)}
            </div>
            <button className="btn" onClick={()=>{handlePlaceOrder()}}>Place Order</button>
            </div>
        </>
    );
};

export default CartList;