import { useState } from "react"
import { Box, Button, TextField, Typography } from "@mui/material"

const LoginForm = ({ handleLogin }) => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const onSubmit = (event) => {
    event.preventDefault()
    handleLogin(username, password)
    setPassword("")
  }

  return (
    <Box component="form" onSubmit={onSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2, maxWidth: 400 }}>
      <Typography variant="h4" component="h2">
        log in to application
      </Typography>
      <TextField label="username" id="username" name="username" value={username} onChange={({ target }) => setUsername(target.value)} />
      <TextField label="password" id="password" name="password" type="password" value={password} onChange={({ target }) => setPassword(target.value)} />
      <Button variant="contained" type="submit">
        login
      </Button>
    </Box>
  )
}

export default LoginForm
