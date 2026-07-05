import React, {createContext} from "react";
import newproducts from "../assets/newproducts";
// import '../assets/data'
export const ShopContext = createContext(null);

const ShopContextProvider = (props) => {
    const contextValue ={newproducts};

    return (
        <ShopContext.Provider value = {contextValue}>
            {props.children}
        </ShopContext.Provider>
    );
}

export default ShopContextProvider;
