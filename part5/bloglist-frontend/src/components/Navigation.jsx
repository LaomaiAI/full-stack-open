import { AppBar, Button, Toolbar, Typography } from "@mui/material"
import { Link } from "react-router-dom"

const Navigation = ({ user, onLogout }) => {
  return (
    <AppBar position="static" sx={{ marginBottom: 2 }}>
      <Toolbar>
        <Button color="inherit" component={Link} to="/">
          blogs
        </Button>
        {user && (
          <Button color="inherit" component={Link} to="/create">
            create new blog
          </Button>
        )}
        {user ? (
          <>
            <Typography sx={{ flexGrow: 1, marginLeft: 2 }}>
              {`${user.name} logged in`}
            </Typography>
            <Button color="inherit" onClick={onLogout}>
              log out
            </Button>
          </>
        ) : (
          <Button color="inherit" component={Link} to="/login" sx={{ marginLeft: "auto" }}>
            log in
          </Button>
        )}
      </Toolbar>
    </AppBar>
  )
}

export default Navigation
