import { useState, useContext } from "react";
import {
  Outlet,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  AppBar,
  Avatar,
  Badge,
  Box,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  InputAdornment,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  TextField,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  Dashboard,
  LocalHospital,
  EventAvailable,
  CalendarMonth,
  Notifications,
  Person,
  Logout,
  Search,
  DarkMode,
  LightMode,
  Settings,
  Menu as MenuIcon,
} from "@mui/icons-material";

import { ColorModeContext } from "../main";

const drawerWidth = 260;

export default function Layout() {
  const navigate = useNavigate();

  const colorMode = useContext(ColorModeContext);

  const [mobileOpen, setMobileOpen] = useState(false);

  const [profileAnchor, setProfileAnchor] =
    useState(null);

  const [notificationAnchor, setNotificationAnchor] =
    useState(null);

  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  const menu = [
    {
      label: "Dashboard",
      path: "/home",
      icon: <Dashboard />,
    },
    {
      label: "Doctors",
      path: "/doctors",
      icon: <LocalHospital />,
    },
    {
      label: "Book Appointment",
      path: "/book",
      icon: <EventAvailable />,
    },
    {
      label: "Appointments",
      path: "/appointments",
      icon: <CalendarMonth />,
    },
  ];

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  const drawer = (
    <>
      <Toolbar />

      <Box
        sx={{
          textAlign: "center",
          py: 4,
        }}
      >
        <Avatar
          sx={{
            bgcolor: "primary.main",
            width: 70,
            height: 70,
            mx: "auto",
            fontSize: 30,
          }}
        >
          🏥
        </Avatar>

        <Typography
          variant="h5"
          fontWeight="bold"
          mt={2}
        >
          MedCare
        </Typography>

        <Typography
          color="text.secondary"
        >
          Hospital Portal
        </Typography>
      </Box>

      <Divider />

      <List sx={{ px: 2, mt: 2 }}>
        {menu.map((item) => (
          <ListItemButton
            key={item.path}
            component={NavLink}
            to={item.path}
            sx={{
              borderRadius: 3,
              mb: 1,

              "&.active": {
                bgcolor: "primary.main",
                color: "#fff",

                "& .MuiListItemIcon-root": {
                  color: "#fff",
                },
              },
            }}
          >
            <ListItemIcon>
              {item.icon}
            </ListItemIcon>

            <ListItemText
              primary={item.label}
            />
          </ListItemButton>
        ))}
      </List>

      <Box sx={{ flexGrow: 1 }} />

      <Divider />

      <Box p={2}>
        <Box
          display="flex"
          alignItems="center"
          gap={2}
          mb={2}
        >
          <Avatar sx={{ bgcolor: "primary.main" }}>
            {(user.name || "A")
              .charAt(0)
              .toUpperCase()}
          </Avatar>

          <Box>
            <Typography fontWeight="bold">
              {user.name || "Administrator"}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {user.email || "admin@hospital.com"}
            </Typography>
          </Box>
        </Box>

        <ListItemButton
          onClick={logout}
          sx={{
            borderRadius: 2,
            color: "error.main",
          }}
        >
          <ListItemIcon
            sx={{
              color: "error.main",
            }}
          >
            <Logout />
          </ListItemIcon>

          <ListItemText primary="Logout" />
        </ListItemButton>
      </Box>
    </>
  );
  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* App Bar */}

      <AppBar
        position="fixed"
        elevation={1}
        sx={{
          width: {
            sm: `calc(100% - ${drawerWidth}px)`,
          },
          ml: {
            sm: `${drawerWidth}px`,
          },
          bgcolor: "background.paper",
          color: "text.primary",
        }}
      >
        <Toolbar>
          {/* Mobile Menu */}

          <IconButton
            edge="start"
            color="inherit"
            onClick={() =>
              setMobileOpen(!mobileOpen)
            }
            sx={{
              mr: 2,
              display: {
                sm: "none",
              },
            }}
          >
            <MenuIcon />
          </IconButton>

          <Typography
            variant="h6"
            fontWeight="bold"
            sx={{ mr: 4 }}
          >
            Hospital Dashboard
          </Typography>

          {/* Search */}

          <TextField
            size="small"
            placeholder="Search..."
            sx={{
              width: 320,
              display: {
                xs: "none",
                md: "block",
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
          />

          <Box sx={{ flexGrow: 1 }} />

          {/* Dark Mode */}

          <Tooltip title="Toggle Theme">
            <IconButton
              color="inherit"
              onClick={colorMode.toggleColorMode}
            >
              <DarkMode />
            </IconButton>
          </Tooltip>

          {/* Notifications */}

          <Tooltip title="Notifications">
            <IconButton
              color="inherit"
              onClick={(e) =>
                setNotificationAnchor(
                  e.currentTarget
                )
              }
            >
              <Badge
                badgeContent={4}
                color="error"
              >
                <Notifications />
              </Badge>
            </IconButton>
          </Tooltip>

          <Menu
            anchorEl={notificationAnchor}
            open={Boolean(notificationAnchor)}
            onClose={() =>
              setNotificationAnchor(null)
            }
          >
            <MenuItem>
              Appointment booked
            </MenuItem>

            <MenuItem>
              New doctor added
            </MenuItem>

            <MenuItem>
              Patient registered
            </MenuItem>

            <MenuItem>
              System running normally
            </MenuItem>
          </Menu>

          {/* Profile */}

          <IconButton
            color="inherit"
            onClick={(e) =>
              setProfileAnchor(
                e.currentTarget
              )
            }
          >
            <Avatar
              sx={{
                bgcolor: "primary.main",
              }}
            >
              {(user.name || "A")
                .charAt(0)
                .toUpperCase()}
            </Avatar>
          </IconButton>

          <Menu
            anchorEl={profileAnchor}
            open={Boolean(profileAnchor)}
            onClose={() =>
              setProfileAnchor(null)
            }
          >
            <MenuItem>
              <Person sx={{ mr: 1 }} />
              Profile
            </MenuItem>

            <MenuItem>
              <Settings sx={{ mr: 1 }} />
              Settings
            </MenuItem>

            <Divider />

            <MenuItem onClick={logout}>
              <Logout
                sx={{
                  mr: 1,
                  color: "error.main",
                }}
              />
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Sidebar Desktop */}

      <Box
        component="nav"
        sx={{
          width: {
            sm: drawerWidth,
          },
          flexShrink: {
            sm: 0,
          },
        }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() =>
            setMobileOpen(false)
          }
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: {
              xs: "block",
              sm: "none",
            },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>

        <Drawer
          variant="permanent"
          sx={{
            display: {
              xs: "none",
              sm: "block",
            },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: {
            sm: `calc(100% - ${drawerWidth}px)`,
          },
          bgcolor: "background.default",
          minHeight: "100vh",
        }}
      >
        <Toolbar />

        <Outlet />
      </Box>
    </Box>
  );
}