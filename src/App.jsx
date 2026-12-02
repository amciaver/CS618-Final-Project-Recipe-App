import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthContextProvider } from './contexts/AuthContext.jsx'
import PropTypes from 'prop-types'
import { ApolloProvider } from '@apollo/client/react/index.js'
import { ApolloClient, InMemoryCache } from '@apollo/client/core/index.js'
import { HelmetProvider } from 'react-helmet-async'
import { io } from 'socket.io-client'

const queryClient = new QueryClient()

const apolloClient = new ApolloClient({
  uri: import.meta.env.VITE_GRAPHQL_URL,
  cache: new InMemoryCache(),
})

if (typeof window !== 'undefined') {
  const socket = io(import.meta.env.VITE_SOCKET_HOST, {
    auth: {
      token: new URLSearchParams(window.location.search).get('token'),
    },
  })

  socket.on('connect', () => {
    console.log('connected to socket.io as', socket.id)
    socket.emit(
      'chat.message',
      new URLSearchParams(window.location.search).get('mymsg'),
    )
  })
  socket.on('connect_error', (err) => {
    console.error('socket.io connect error:', err)
  })
  socket.on('chat.message', (msg) => {
    console.log(`${msg.username}: ${msg.message}`)
  })
}

export function App({ children }) {
  return (
    <HelmetProvider>
      <ApolloProvider client={apolloClient}>
        <QueryClientProvider client={queryClient}>
          <AuthContextProvider>{children}</AuthContextProvider>
        </QueryClientProvider>
      </ApolloProvider>
    </HelmetProvider>
  )
}
App.propTypes = {
  children: PropTypes.element.isRequired,
}
