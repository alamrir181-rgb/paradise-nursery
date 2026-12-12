import React,{useState} from "react";
import {configureStore} from "@reduxjs/toolkit";
import {Provider} from "react-redux";
import cartReducer from "./CartSlice";
import ProductList from "./ProductList";
import "./App.css";
const store=configureStore({reducer:{cart:cartReducer}});
function AppContent(){
 const [showProductList,setShowProductList]=useState(false);
 const handleGetStartedClick=()=>setShowProductList(true);
 return <div className="app-container">{!showProductList?<main className="landing-page"><div className="landing-content"><h1>Welcome to Paradise Nursery</h1><p>Bring nature home. Discover beautiful plants for every space.</p><button className="get-started-button" onClick={handleGetStartedClick}>Get Started</button></div></main>:<ProductList/>}</div>;
}
export default function App(){return <Provider store={store}><AppContent/></Provider>}