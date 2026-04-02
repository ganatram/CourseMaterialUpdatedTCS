/* eslint-disable no-param-reassign, operator-assignment */

// app-1 functional
/* 
export function ProductList() {
  return (
    <div className="ui unstackable items">
      Hello, friend! I am a basic React functional component.
    </div>
  );
} */

// app-2 functional
/* export function ProductList() {
  return (
    <div className="ui unstackable items">
      <Product />
    </div>
  );
} 

export function Product() {
  return (
    <div className="item">
      <div className="image">
        <img src="images/products/image-aqua.png" />
      </div>
      <div className="middle aligned content">
        <div className="description">
          <a>Fort Knight</a>
          <p>Authentic renaissance actors, delivered in just two weeks.</p>
        </div>
        <div className="extra">
          <span>Submitted by:</span>
          <img className="ui avatar image" src="images/avatars/daniel.jpg" />
        </div>
      </div>
    </div>
  );
} */

// app-3 functional
// export function ProductList() {
//   const product = Seed.products[0];
//   return (
//     <div className="ui unstackable items">
//       <Product
//         id={product.id}
//         title={product.title}
//         description={product.description}
//         url={product.url}
//         votes={product.votes}
//         submitterAvatarUrl={product.submitterAvatarUrl}
//         productImageUrl={product.productImageUrl}
//       />
//     </div>
//   );
// }

// export function Product(props) {
//   return (
//     <div className="item">
//       <div className="image">
//         <img src={props.productImageUrl} />
//       </div>
//       <div className="middle aligned content">
//         <div className="header">
//           <a>
//             <i className="large caret up icon" />
//           </a>
//           {props.votes}
//         </div>
//         <div className="description">
//           <a href={props.url}>{props.title}</a>
//           <p>{props.description}</p>
//         </div>
//         <div className="extra">
//           <span>Submitted by:</span>
//           <img
//             className="ui avatar image"
//             src={props.submitterAvatarUrl}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// app-4 functional
/* export function ProductList() {
    const productComponents = Seed.products.map((product) => (
    <Product
      key={'product-' + product.id}
      id={product.id}
      title={product.title}
      description={product.description}
      url={product.url}
      votes={product.votes}
      submitterAvatarUrl={product.submitterAvatarUrl}
      productImageUrl={product.productImageUrl}
    />
  ));
  return (
    <div className='ui unstackable items'>
      {productComponents}
    </div>
  );
}

export function Product(props) {
  return (
    <div className="item">
      <div className="image">
        <img src={props.productImageUrl} />
      </div>
      <div className="middle aligned content">
        <div className="header">
          <a>
            <i className="large caret up icon" />
          </a>
          {props.votes}
        </div>
        <div className="description">
          <a href={props.url}>{props.title}</a>
          <p>{props.description}</p>
        </div>
        <div className="extra">
          <span>Submitted by:</span>
          <img
            className="ui avatar image"
            src={props.submitterAvatarUrl}
          />
        </div>
      </div>
    </div>
  );
} */

// app-5 functional
// export function ProductList() {

//   const products = Seed.products.sort((a, b) => (
//     b.votes - a.votes
//   ));

//   const productComponents = products.map((product) => (
//     <Product
//       key={'product-' + product.id}
//       id={product.id}
//       title={product.title}
//       description={product.description}
//       url={product.url}
//       votes={product.votes}
//       submitterAvatarUrl={product.submitterAvatarUrl}
//       productImageUrl={product.productImageUrl}
//     />
//   ));

// return (
//   <div className='ui unstackable items'>
//     {productComponents}
//   </div>
// );
// }

// export function Product(props) {
// return (
//   <div className="item">
//     <div className="image">
//       <img src={props.productImageUrl} />
//     </div>
//     <div className="middle aligned content">
//       <div className="header">
//         <a>
//           <i className="large caret up icon" />
//         </a>
//         {props.votes}
//       </div>
//       <div className="description">
//         <a href={props.url}>{props.title}</a>
//         <p>{props.description}</p>
//       </div>
//       <div className="extra">
//         <span>Submitted by:</span>
//         <img
//           className="ui avatar image"
//           src={props.submitterAvatarUrl}
//         />
//       </div>
//     </div>
//   </div>
// );
// }

// app-6 functional
/* export function ProductList() {

  function handleProductUpVote(productId) {
    console.log(productId + " was upvoted.");
  }

  const products = Seed.products.sort((a, b) => b.votes - a.votes);

  const productComponents = products.map((product) => (
    <Product
      key={"product-" + product.id}
      id={product.id}
      title={product.title}
      description={product.description}
      url={product.url}
      votes={product.votes}
      submitterAvatarUrl={product.submitterAvatarUrl}
      productImageUrl={product.productImageUrl}
      onVote={handleProductUpVote}
    />
  ));

  return <div className="ui unstackable items">{productComponents}</div>;
}

export function Product(props) {

  function handleUpVote() {
    props.onVote(props.id);
  }

  return (
    <div className="item">
      <div className="image">
        <img src={props.productImageUrl} />
      </div>
      <div className="middle aligned content">
        <div className="header">
          <a onClick={handleUpVote}>
            <i className="large caret up icon" />
          </a>
          {props.votes}
        </div>
        <div className="description">
          <a href={props.url}>{props.title}</a>
          <p>{props.description}</p>
        </div>
        <div className="extra">
          <span>Submitted by:</span>
          <img className="ui avatar image" src={props.submitterAvatarUrl} />
        </div>
      </div>
    </div>
  );
} */

// app- 7 & 8 functional
/* import { useState } from "react";

export function ProductList() {

  function handleProductUpVote(productId) {
    console.log(productId + " was upvoted.");
  }

  const productsfromseed = Seed.products.sort((a, b) => b.votes - a.votes);

  const [products, setProducts] = useState(productsfromseed);

  const productComponents = products.map((product) => (
    <Product
      key={"product-" + product.id}
      id={product.id}
      title={product.title}
      description={product.description}
      url={product.url}
      votes={product.votes}
      submitterAvatarUrl={product.submitterAvatarUrl}
      productImageUrl={product.productImageUrl}
      onVote={handleProductUpVote}
    />
  ));

  return <div className="ui unstackable items">{productComponents}</div>;
}

export function Product(props) {

  function handleUpVote() {
    props.onVote(props.id);
  }

  return (
    <div className="item">
      <div className="image">
        <img src={props.productImageUrl} />
      </div>
      <div className="middle aligned content">
        <div className="header">
          <a onClick={handleUpVote}>
            <i className="large caret up icon" />
          </a>
          {props.votes}
        </div>
        <div className="description">
          <a href={props.url}>{props.title}</a>
          <p>{props.description}</p>
        </div>
        <div className="extra">
          <span>Submitted by:</span>
          <img className="ui avatar image" src={props.submitterAvatarUrl} />
        </div>
      </div>
    </div>
  );
} */

// app- 9 functional
import { useState } from "react";

export function ProductList() {
  const [products, setProducts] = useState(Seed.products);

  function handleProductUpVote(productId) {  
    const nextProducts = products.map((product) => {
      if (product.id === productId) {
        return Object.assign({}, product, {
          votes: product.votes + 1,
        });
      } else {
        return product;
      }
    });

    setProducts(nextProducts);
  }

  const productsSorted = products.sort((a, b) => b.votes - a.votes);

  const productComponents = productsSorted.map((product) => (
    <Product
      key={"product-" + product.id}
      id={product.id}
      title={product.title}
      description={product.description}
      url={product.url}
      votes={product.votes}
      submitterAvatarUrl={product.submitterAvatarUrl}
      productImageUrl={product.productImageUrl}
      onVote={handleProductUpVote}
    />
  ));

  return <div className="ui unstackable items">{productComponents}</div>;
}

export function Product(props) {
  function handleUpVote() {
    props.onVote(props.id);
  }

  return (
    <div className="item">
      <div className="image">
        <img src={props.productImageUrl} />
      </div>
      <div className="middle aligned content">
        <div className="header">
          <a onClick={handleUpVote}>
            <i className="large caret up icon" />
          </a>
          {props.votes}
        </div>
        <div className="description">
          <a href={props.url}>{props.title}</a>
          <p>{props.description}</p>
        </div>
        <div className="extra">
          <span>Submitted by:</span>
          <img className="ui avatar image" src={props.submitterAvatarUrl} />
        </div>
      </div>
    </div>
  );
}

