import app from './app.js'
import { config } from './config/env.js'
import { loadUsers } from './store/userStore.js'

await loadUsers()

app.listen(config.port, () => {
  console.log(`API running on http://localhost:${config.port}`)
})
