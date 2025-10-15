import {useState} from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import ProductView from './ProductView';

const ProductCard = ({
                         productId,
                         productName,
                         image,
                         description,
                         quantity,
                         price,
                         discount,
                         specialPrice,
                     }) => {

    const [openModal, setOpenModal] = useState(false)
    const btnLoader = false
    const [viewSelectedProduct, setViewSelectedProduct] = useState("")
    const isAvailable = quantity > 0
    const handleProductView=(product)=>{
        setViewSelectedProduct(product)
        setOpenModal(true)
    }
    return (
        <div
            className="border rounded-lg shadow-xl overflow-hidden transition-shadow duration-300">
            <div onClick={() => {
                handleProductView({
                         id:productId,
                         productName,
                         image,
                         description,
                         quantity,
                         price,
                         discount,
                         specialPrice,
                })
            }} className="w-full overflow-hidden aspect-[3/2]">
                <img src={image} alt={productName}
                     className="w-full h-full cursor-pointer transition-transform duration transform hover:scale-105"/>
            </div>
            <div className="p-4">
                <h2 onClick={() => {
                    handleProductView({
                         id:productId,
                         productName,
                         image,
                         description,
                         quantity,
                         price,
                         discount,
                         specialPrice,
                })
                }}
                    className="text-lg font-semibold mb-2 cursor-pointer">{productName}</h2>
                <div className="min-h-20 max-h-20">
                    <p className="text-gray-600 font-sm">{description}</p>
                </div>
                <div
                    className="flex items-center justify-between">{specialPrice
                    ? <div className="flex flex-col">
                    <span
                        className="text-gray-400 line-through">${Number(price).toFixed(2)}</span>
                        <span
                            className="text-slate-700 text-xl font-bold">${Number(specialPrice).toFixed(2)}</span>
                    </div> : <div className="">  <span
                        className="text-slate-700 text-xl font-bold">{" "}${Number(price).toFixed(2)}</span>
                    </div>}
                <button
                disabled={!isAvailable||btnLoader}
                onClick={()=>{}}
                 className={`bg-blue-500 ${isAvailable ? "opacity-100" +
                    " hover:bg-blue-600" : "opacity-70"} text-white py-2 px-3 rounded-lg items-center transition-colors`}>
                        <FaShoppingCart className="mr-2"/>
                        {isAvailable ? "Add to" +
                    " cart" : "Stock" +
                    " Out"}</button>
                    </div>
            </div>
            <ProductView
             open={openModal}
             setOpen={setOpenModal}
             product={viewSelectedProduct}
             isAvailable={isAvailable}/>
        </div>
    );
};

export default ProductCard;