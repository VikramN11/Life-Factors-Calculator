type AuthLoadingProps = {
  message?: string
}

export function AuthLoading({ message = 'Loading...' }: AuthLoadingProps) {
  return (
    <div className="auth-loading">
      <p>{message}</p>
    </div>
  )
}
