

export const fetchProducts = async () => {

    try {
        const response = await fetch("https://fakestoreapi.com/products");
        
        if(!response.ok){
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json(); // products data 
        return data; // return product data  array

    } catch(err) {
        console.log("Erroe Fatching Products", err);
        return []  //Empty array
    }
}






