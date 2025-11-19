import React, { useContext, useState } from "react";
import "../styles/home.css";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "../global/features";

const Home = () => {
  const count = useSelector(state => state.counter.value);
  const dispatch = useDispatch();

  console.log(count);
  return (
    <div className="home_body">
      <div className="counter_card">
        <span>{count}</span>
        <button onClick={() => dispatch(increment())}>Add</button>
        <button onClick={() => dispatch(decrement())}>Reduce</button>
      </div>
    </div>
  );
};

export default Home;
