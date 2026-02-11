import {useDispatch, useSelector} from "react-redux";
import {addItem, removeItem} from "../redux/slice.js";
import {useEffect} from "react";
import {fetchProducts} from '../redux/productsSlice.js'

const Product = () => {

  const dispatch = useDispatch()

  const cartSelector = useSelector((state) => state.cart.items);


  useEffect(() => {
    dispatch(fetchProducts())
  },[])

  const productsSelector = useSelector(state => state.products.items);

  return (
        <div className="grid">
          {productsSelector.length && productsSelector.map((item, index) => (
            <div key={item.id} className="card">
              <img src={item.thumbnail} alt="thumbnail"/>
              <div className="content">
                <div className="title">{item.title}</div>
                <div className="brand">{item.brand}</div>
                <div className="price">{item.price}</div>
                <div className="rating">{item.rating}</div>
                {
                  cartSelector.find((cartItem) => cartItem.id === item.id) ?
                    <button onClick={()=>{dispatch(removeItem(item))}} className="btn remove-button">Remove from Cart</button> :
                    <button onClick={()=>{dispatch(addItem(item))}} className="btn">Add to Cart</button>


                }
              </div>
            </div>
          ))}
        </div>
    )
}

export default Product