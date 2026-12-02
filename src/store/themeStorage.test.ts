import { isPaletteMode } from './themeStorage'

describe('isPaletteMode', () => {
  // Valid values: should return true
//   it.each takes a list of inputs and runs the same test once for each one:
// %s in the name is replaced by the input,  so each run shows up separately in the output, for example rejects blue.
  it.each(['light', 'dark'])('accepts %s', (value) => {
    expect(isPaletteMode(value)).toBe(true)
  })

  // Invalid values: anything else that could be in localStorage
  it.each(['blue', '', null, undefined, 123])('rejects %p', (value) => {
    expect(isPaletteMode(value)).toBe(false)
  })
})