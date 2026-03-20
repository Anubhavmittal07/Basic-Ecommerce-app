import './PrductCard.css'
export default function PrductCard({product, addTocart}){
    return(
        <div>
            <div class="box">
            <img src={product.image} alt={product.name} />
            <h4>{product.name}</h4>
            <p>{product.price}</p>
            <button onClick={()=>addTocart(product)}>Add to Cart</button>
            </div>        
        </div>
    );
}