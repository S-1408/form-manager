import {Button, Container, IconButton, Stack, TextField, Typography} from "@mui/material"
import AddIcon from '@mui/icons-material/Add'
import { useAppDispatch, useAppSelector } from "./store/hooks";
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { toggleThemeMode } from "./store/uiSlice";

function App() {
   const themeMode = useAppSelector(state=>state.ui.themeMode)
   const dispatch = useAppDispatch() //  top level: get the function
  return (
    <Container>
      <IconButton onClick={()=>dispatch(toggleThemeMode())} aria-label="toggle theme" >
         {
          themeMode ==="light"?<DarkModeIcon /> :<LightModeIcon/>
         }
      </IconButton>
     <Stack spacing={2}>
      <Typography variant="h4">Form Manager</Typography>
      <TextField label="Name"/>
        <Button variant="contained" startIcon={<AddIcon />}>Create</Button>
     </Stack>
    </Container>
  )
}

export default App
