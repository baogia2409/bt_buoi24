import React from "react";

export default function Item({ title, content }) {
  return (
    <div className="col-lg-3 col-md-6 mb-4">
      <div className="card h-100">
        <img
          className="card-img-top"
          src="https://placehold.co/500x325"
          alt="500 x 325"
        />
        <div className="card-body">
          <h4 className="card-title">{title}</h4>
          <p className="card-text">{content}</p>
        </div>
        <div className="card-footer">
          <a href="#" className="btn btn-primary">Find Out More!</a>
        </div>
      </div>
    </div>
  );
}
