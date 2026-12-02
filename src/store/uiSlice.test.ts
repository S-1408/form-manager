import uiReducer, { setThemeMode, toggleThemeMode, type UiState } from "./uiSlice"

describe('uiSlice',()=>{
    describe("toggleThemeMode",()=>{

        it("Switch light to dark",()=>{
            // arrange -build the state we start from
           const previousState:UiState = {themeMode:"light"}
           // Act - call the reducer directory , the way redux would on dispacth
           const nextState = uiReducer(previousState,toggleThemeMode())
           // Assert - check the result
           expect(nextState.themeMode).toBe('dark')
           // Assert 2: we got back a NEW object, not the same one modified
          expect(nextState).not.toBe(previousState)
        })

         it('switches dark to light', () => {
          // arrange -build the state we start from
           const previousState:UiState = {themeMode:"dark"}
           // Act - call the reducer directory , the way redux would on dispacth
           const nextState = uiReducer(previousState,toggleThemeMode())
           // Assert - check the result
           expect(nextState.themeMode).toBe('light')
    })
    })
    describe('setThemeMode', () => {
    it('sets the given mode', () => {
      // TODO: start from 'light', dispatch setThemeMode('dark'), expect 'dark'
       // arrange -build the state we start from
           const previousState:UiState = {themeMode:"light"}
           // Act - call the reducer directory , the way redux would on dispacth
           const nextState = uiReducer(previousState,setThemeMode('dark'))
           // Assert - check the result
           expect(nextState.themeMode).toBe('dark')
      // Hint: unlike toggle, this action creator takes an argument (the payload)
    })
  })
})