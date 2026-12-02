const ProductCard = ({image, productName, price, available}) => {
  return (
  <>
  <div className="container">
    <div className="row">
        <div className="card bg-secondary-subtle">
            <div className="card-body">
                <img src={image} className="img-fluid"/>
                <h2 className="text-danger fs-4 ">{productName}</h2>
                <h3 className="text-dark fs-3">{price}</h3>
                <p className="text-success fs-2">{available}</p>
            </div>
        </div>
    </div>
  </div>
  </>  
  );
};

export default ProductCard