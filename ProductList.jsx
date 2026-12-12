import React,{useState} from "react";
import {useDispatch,useSelector} from "react-redux";
import {addItem} from "./CartSlice";
import CartItem from "./CartItem";
import AboutUs from "./AboutUs";
const plantsArray=[
{category:"Indoor Plants",plants:[
{id:1,name:"Snake Plant",image:"https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=600",cost:18},{id:2,name:"Monstera Deliciosa",image:"https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600",cost:25},{id:3,name:"Peace Lily",image:"https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=600",cost:20},{id:4,name:"ZZ Plant",image:"https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600",cost:22},{id:5,name:"Pothos",image:"https://images.unsplash.com/photo-1616699002805-0741e1e4a9c5?w=600",cost:15},{id:6,name:"Rubber Plant",image:"https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600",cost:24}]},
{category:"Succulents",plants:[
{id:7,name:"Aloe Vera",image:"https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600",cost:12},{id:8,name:"Echeveria",image:"https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600",cost:10},{id:9,name:"Jade Plant",image:"https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600",cost:14},{id:10,name:"Haworthia",image:"https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600",cost:13},{id:11,name:"String of Pearls",image:"https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=600",cost:16},{id:12,name:"Cactus",image:"https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600",cost:9}]},
{category:"Flowering Plants",plants:[
{id:13,name:"Orchid",image:"https://images.unsplash.com/photo-1566920242767-6b5c6f3f8e9d?w=600",cost:28},{id:14,name:"Anthurium",image:"https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=600",cost:26},{id:15,name:"African Violet",image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600",cost:19},{id:16,name:"Kalanchoe",image:"https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=600",cost:17},{id:17,name:"Gardenia",image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600",cost:23},{id:18,name:"Bromeliad",image:"https://images.unsplash.com/photo-1566920242767-6b5c6f3f8e9d?w=600",cost:21}]}];
export default function ProductList(){
 const dispatch=useDispatch(),cartItems=useSelector(state=>state.cart);
 const [showCart,setShowCart]=useState(false),[addedToCart,setAddedToCart]=useState({});
 const calculateTotalQuantity=()=>cartItems.reduce((sum,item)=>sum+item.quantity,0);
 const handleAddToCart=plant=>{dispatch(addItem(plant));setAddedToCart(prev=>({...prev,[plant.name]:true}));};
 const handleHomeClick=()=>{setShowCart(false);window.scrollTo({top:0,behavior:"smooth"});};
 const handlePlantsClick=()=>setShowCart(false),handleCartClick=()=>setShowCart(true),handleContinueShopping=()=>setShowCart(false);
 return <><nav className="navbar"><div className="navbar-brand" onClick={handleHomeClick}>Paradise Nursery</div><div className="navbar-links"><button onClick={handleHomeClick}>Home</button><button onClick={handlePlantsClick}>Plants</button><button className="cart-link" onClick={handleCartClick}>Cart <span id="cart_quantity_count" className="cart-quantity">{calculateTotalQuantity()}</span></button></div></nav>
 {showCart?<CartItem onContinueShopping={handleContinueShopping}/>:<><main className="product-list"><h1>Our Plants</h1>{plantsArray.map(category=><section className="category-section" key={category.category}><h2>{category.category}</h2><div className="product-list-grid">{category.plants.map(plant=><article className="plant-card" key={plant.id}><img src={plant.image} alt={plant.name}/><h3>{plant.name}</h3><p>Price: ${plant.cost.toFixed(2)}</p><button className="primary-button" disabled={!!addedToCart[plant.name]||cartItems.some(item=>item.id===plant.id)} onClick={()=>handleAddToCart(plant)}>{addedToCart[plant.name]||cartItems.some(item=>item.id===plant.id)?"Added to Cart":"Add to Cart"}</button></article>)}</div></section>)}</main><AboutUs/></>}</>;
}