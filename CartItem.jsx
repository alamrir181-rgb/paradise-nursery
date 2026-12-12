import React from "react";
import {useDispatch,useSelector} from "react-redux";
import {removeItem,updateQuantity} from "./CartSlice";
export default function CartItem({onContinueShopping}){
 const dispatch=useDispatch(),cartItems=useSelector(state=>state.cart);
 const getPrice=cost=>typeof cost==="number"?cost:Number(String(cost).replace("$",""))||0;
 const calculateTotalAmount=()=>cartItems.reduce((sum,item)=>sum+item.quantity*getPrice(item.cost),0);
 const calculateTotalCost=item=>(item.quantity*getPrice(item.cost)).toFixed(2);
 const handleIncrement=item=>dispatch(updateQuantity({id:item.id,name:item.name,quantity:item.quantity+1}));
 const handleDecrement=item=>item.quantity>1?dispatch(updateQuantity({id:item.id,name:item.name,quantity:item.quantity-1})):dispatch(removeItem(item.id??item.name));
 const handleRemove=item=>dispatch(removeItem(item.id??item.name));
 const handleCheckoutShopping=e=>{e.preventDefault();alert("Functionality to be added for future reference");};
 const handleContinueShopping=e=>{e.preventDefault();if(onContinueShopping)onContinueShopping(e);};
 if(!cartItems.length)return <main className="cart-container empty-cart"><h2>Your Shopping Cart</h2><p>Your cart is currently empty.</p><button className="get-started-button" onClick={handleContinueShopping}>Continue Shopping</button></main>;
 return <main className="cart-container"><h1>Shopping Cart</h1>{cartItems.map(item=><article className="cart-item" key={item.id??item.name}><img className="cart-item-image" src={item.image} alt={item.name}/><div className="cart-item-details"><h3 className="cart-item-name">{item.name}</h3><p className="cart-item-cost">Unit Price: ${getPrice(item.cost).toFixed(2)}</p><div className="quantity-controls"><button onClick={()=>handleDecrement(item)} aria-label="Decrease quantity">-</button><span>{item.quantity}</span><button onClick={()=>handleIncrement(item)} aria-label="Increase quantity">+</button></div><p>Total: ${calculateTotalCost(item)}</p></div><button className="cart-item-delete" onClick={()=>handleRemove(item)}>Delete</button></article>)}<section className="cart-summary"><h2>Total Cart Amount: ${calculateTotalAmount().toFixed(2)}</h2><div className="cart-actions"><button className="get-started-button" onClick={handleContinueShopping}>Continue Shopping</button><button className="get-started-button1" onClick={handleCheckoutShopping}>Checkout</button></div></section></main>;
}