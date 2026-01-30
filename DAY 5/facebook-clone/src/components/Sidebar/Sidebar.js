import React from "react";
import SidebarRow from "../SidebarRow/SidebarRow";

const Sidebar = ({ user }) => {
  return (
    <div>
      <SidebarRow title={user.user_metadata.name} src={user.user_metadata.avatar_url} />
      <SidebarRow title="Friends" />
      <SidebarRow title="Marketplace" />
    </div>
  );
};

export default Sidebar;
