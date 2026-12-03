function ProductCard({name, age, image}){
    return(
 <>
 <div className="div">Hi</div>
 <div className="hi">
    this is from product card component
    </div>
<p>{name}</p>
<p>{age}</p>
 <img src={image} style={{width:"100px"}}/>
 </>


    )
}
export default ProductCard