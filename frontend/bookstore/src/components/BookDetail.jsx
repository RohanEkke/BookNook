import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axiosInstance from '../axiosInstance';

const BookDetail = () => {
  const {id} = useParams();
  const [book, setBook] = useState(null);
  const [addingToCart, setAddingToCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const navigate = useNavigate();


  // console.log("book id =======>", id)

  const getBook = async () => {
    try{

      const response = await axiosInstance.get(`/book/${id}/`);
      // console.log("specific book ==========>", response.data)
      setBook(response.data)

    }catch(error){

      console.log("error======>", error.response?.data)

    }

  
  }
  useEffect(() => {
    getBook();
  }, [id]);

  if (!book) {
    return <div className="container mt-5">Loading...</div>;
  }
  
  const addToCart = async () => {

    const getToken = localStorage.getItem("accessToken")

    if (!getToken) {
      navigate("/login");
      return
    }

    if (addedToCart) {
        return;
    }

    try {

        await axiosInstance.post("/cart/add/", {
            book_id: book.id,
            quantity: 1
        });

        setAddedToCart(true);

    } catch (error) {

        console.log(
            "Add to cart error ======>",
            error.response?.data
        );

    }finally {
        setAddingToCart(false);
    }
  };

  const buyNow = () => {
    const getToken = localStorage.getItem("accessToken");

    if (!getToken) {
      navigate("/login");
      return;
    }
    navigate("/cheakout", {
          state: {
              bookId: book.id,
              quantity: 1
          }
      });
  }


  
  return (
    <>
    <div className='container py-5'>
      
      <div className='row justify-content-center align-items-center g-5'>
        <div className='col-md-5'>
          <img
            src={book.image}
            className="w-75 border-1 rounded-3 shadow"
            alt={book.title}
          />

        </div>
        <div className='col-md-7'>
          
            <span
              className="text-uppercase fw-semibold"
              style={{ color: "#A3572A", letterSpacing: "1px" }}
            >
              Mystery
            </span>

            <h1 className="display-5 fw-bold mt-2 mb-2">
              {book.title}
            </h1>
            <div className="mb-3">
            <span style={{ color: "#A3572A" }}>
              ★★★★★
            </span>
            <span className="text-muted ms-2">
              4.8 · 128 reviews
            </span>
          </div>

            <h2 className="fw-bold mb-1" style={{ color: "#A3572A" }}>
              ₹{book.price}
            </h2>

           {book.stock > 0 ? (
              <small className="text-success fw-semibold">
                ✓ In Stock ({book.stock} available)
              </small>
            ) : (
              <small className="text-danger fw-semibold">
                ✕ Out of Stock
              </small>
            )}
            <div className="border-top mt-4 pt-4">
              <h5 className="fw-bold">About this book</h5>

              <p className="text-secondary lh-lg">
                {book.description}
              </p>
            </div>
          
          <div className="d-flex gap-3 mt-4">

            <button
              className="btn btn-lg text-white px-4"
              style={{
                backgroundColor:
                  book.stock <= 0 ? "#6c757d" :
                  addedToCart ? "#6c757d" : "#A3572A"
              }}
              onClick={addToCart}
              disabled={book.stock <= 0 || addingToCart}
            >
              {book.stock <= 0
                ? "Out of Stock"
                : addingToCart
                  ? "Adding..."
                  : addedToCart
                    ? "Added to Cart"
                    : "Add to Cart"}
            </button>

            <button
              className="btn btn-lg px-4"
              style={{
                border: "1px solid #A3572A",
                color: "#A3572A"
              }}
              onClick={buyNow}
              disabled={book.stock <= 0}
            >
              {book.stock <= 0 ? "Unavailable" : "Buy Now"}
            </button>

          </div>


        </div>

      </div>
    

    </div>
    </>
  )
}

export default BookDetail