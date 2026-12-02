// typed hooks
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from './index'

// custom hooks 
export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()


// Why these exist
// Plain useSelector has no idea what your store looks like:

// const mode = useSelector((state) => state.ui.themeMode)
// //                        ^^^^^ state is 'unknown' → TS error
// You would have to write (state: RootState) => ... in every component. With useAppSelector, state is already typed as RootState, so you get autocomplete on state.ui.themeMode,
//  and a typo like state.ui.theme becomes a compile error.