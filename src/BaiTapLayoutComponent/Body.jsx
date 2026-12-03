import React from "react";
import Banner from "./Banner";
import Item from "./Item";

const items = [
  {
    title: "Card title",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.",
  },
  {
    title: "Card title",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.",
  },
  {
    title: "Card title",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.",
  },
  {
    title: "Card title",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.",
  },
];

export default function Body() {
  return (
    <div className="container">
      <Banner />
      <div className="row text-center">
        {items.map((item, index) => (
          <Item key={index} title={item.title} content={item.content} />
        ))}
      </div>
    </div>
  );
}
