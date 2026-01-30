import React from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import Feed from "../Feed/Feed";
import "./Home.css";

const Home = ({ user }) => {
  return (
    <>
      <Header user={user} />
      <div className="app__body">
        <Sidebar user={user} />
        <Feed user={user} />
      </div>
    </>
  );
};

export default Home;
