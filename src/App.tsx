import {Button, Container, Stack, TextField, Typography} from "@mui/material"
import AddIcon from '@mui/icons-material/Add'
function App() {

  return (
    <Container>
     <Stack>
      <Typography variant="h4">Form Manager</Typography>
      <TextField label="Name"/>
        <Button variant="contained" startIcon={<AddIcon />}>Create</Button>
     </Stack>
    </Container>
  )
}

export default App
