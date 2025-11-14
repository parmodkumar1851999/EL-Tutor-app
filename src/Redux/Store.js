import { configureStore } from '@reduxjs/toolkit'
import LoginSlice from './LoginSlice/LoginSlice'
import StoreSlice from './StoreSlice/StoreSlice'
import RegisterSlice from './RagisterSlice/RegisterSlice'
import studentRegisterSlice from './studentRegisterSlice/studentRegisterSlice'
import RoleSlice from './RoleSlice/RoleSlice'
import studentLoginSlice from './studentLoginSlice/studentLoginSlice'


export const store = configureStore({
    reducer: {
      isLogin: LoginSlice,
      isStore:StoreSlice,
      register:RegisterSlice,
      studenetRegister:studentRegisterSlice,
      isStudent:RoleSlice,
      isStudentLogin:studentLoginSlice
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
      immutableCheck: { warnAfter: 128 },
      serializableCheck: { warnAfter: 128 },
    })
  })