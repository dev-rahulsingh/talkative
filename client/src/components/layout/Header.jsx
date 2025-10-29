import React, { lazy, Suspense, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { mainColor } from "../../constants/color";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import Tooltip from "@mui/material/Tooltip";
import GroupIcon from "@mui/icons-material/Group";
import LogoutIcon from "@mui/icons-material/Logout";
import { Backdrop } from "@mui/material";

const LazySearchBar = lazy(() => import("../dialogs/SearchBar"));
const NewGroupDialog = lazy(() => import("../dialogs/NewGroup"));

const Header = () => {
  const [isSearch, setIsSearch] = useState(false);
  const [isGroup, setIsGroup] = useState(false);
  const navigate = useNavigate();
  const handleMobile = () => {};
  const openSearch = () => {
    setIsSearch(!isSearch);
  };
  const openNewGroup = () => {
    setIsGroup(!isGroup);
  };
  const manageGroups = () => {
    navigate("/groups");
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  return (
    <>
      <Box>
        <AppBar position="static" sx={{ bgcolor: mainColor }}>
          <Toolbar>
            <Typography
              variant="h6"
              sx={{ display: { xs: "none", sm: "block" } }}
            >
              Talkative
            </Typography>

            <Box sx={{ display: { xs: "block", sm: "none" } }}>
              <IconButton aria-label="" onClick={handleMobile} color="inherit">
                <MenuIcon sx={{ color: "white" }} />
              </IconButton>
            </Box>

            <Box sx={{ flexGrow: 1 }} />
            <Box>
              <IconButton aria-label="" onClick={openSearch} color="inherit">
                <SearchIcon sx={{ color: "white" }} />
              </IconButton>
              <Tooltip title="Create new group">
                <IconButton
                  aria-label=""
                  onClick={openNewGroup}
                  color="inherit"
                >
                  <AddIcon sx={{ color: "white" }} />
                </IconButton>
              </Tooltip>
              <Tooltip title="Manage Groups">
                <IconButton
                  aria-label=""
                  onClick={manageGroups}
                  color="inherit"
                >
                  <GroupIcon sx={{ color: "white" }} />
                </IconButton>
              </Tooltip>

              {/* logout icon */}
              <IconButton aria-label="" onClick={handleLogout} color="inherit">
                <LogoutIcon sx={{ color: "white" }} />
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>
      </Box>

      {/* search bar appearance  */}
      {isSearch && (
        <Suspense fallback={<Backdrop open={true} />}>
          <LazySearchBar open={isSearch} setOpen={setIsSearch} />
        </Suspense>
      )}

      {/* new group dialog appearance */}
      {isGroup && (
        <Suspense fallback={<Backdrop open={true} />}>
          <NewGroupDialog open={isGroup} setOpen={setIsGroup} />
        </Suspense>
      )}
    </>
  );
};

export default Header;
