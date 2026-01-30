import React from "react";
import "./HomePage.css";

import Topbar from "../../components/TopBar/TopBar";
import LeftSidebar from "../../components/LeftSideBar/LeftSideBar";
import RightSidebar from "../../components/RightSideBar/RightSideBar";
import StoryBar from "../../components/StoryBar/StoryBar";
import Post from "../../components/Post/Post";

function HomePage() {
  return (
    <div className="home">

      <Topbar />

      <div className="layout">

        <LeftSidebar />

        <div className="feed">
          <StoryBar />
          <Post />
        </div>

        <RightSidebar />

      </div>
    </div>
  );
}

export default HomePage;
