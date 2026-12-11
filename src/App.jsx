import { AuthProvider } from '@/core/context/AuthContext'
import { SearchProvider } from '@/core/context/SearchProvider'
import AppRouter from '@/core/router/AppRouter'

function App() {
  return (
    <AuthProvider>
      <SearchProvider>
        <AppRouter />
      </SearchProvider>
    </AuthProvider>
  )
}

export default App