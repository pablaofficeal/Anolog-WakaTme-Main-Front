import { useCallback, useEffect, useMemo, useState } from 'react'
import githubIcon from '../../assets/icon/oauth-login-icons/icon-github.webp'
import googleIcon from '../../assets/icon/oauth-login-icons/icon-google.webp'
import flashIcon from '../../assets/icon/icon-flash.png'
import PluginAuthAuthorizeSection from '../../components/pluginAuth/PluginAuthAuthorizeSection'
import PluginAuthErrorAlert from '../../components/pluginAuth/PluginAuthErrorAlert'
import PluginAuthLoginSection from '../../components/pluginAuth/PluginAuthLoginSection'
import PluginAuthSuccessSection from '../../components/pluginAuth/PluginAuthSuccessSection'
import { getTurnstileSiteKey } from '../../lib/useApi'
import { useAgentAuth } from '../../lib/api/useAgentAuth'
import Footer from '../../components/Footer'
import Menu from '../../components/Menu'

function AgentAuth() {
  const [captchaToken, setCaptchaToken] = useState('')
  const turnstileSiteKey = getTurnstileSiteKey()

  const {
    authStatus,
    authorizeWithOAuth,
    confirmDeviceAuthorization,
    currentUrl,
    deviceCode,
    error,
    isAuthenticated,
    isAuthorized,
    isLoading,
    initializeDeviceAuth,
    userCode,
    userInfo,
    verificationUrl,
  } = useAgentAuth()

  const loginRedirectUrl = useMemo(
    () => `/login?redirect=${encodeURIComponent(currentUrl)}`,
    [currentUrl],
  )

  // Инициализация девайса авторизации при первой загрузке
  useEffect(() => {
    if (!isAuthenticated) return
    if (authStatus !== 'pending' || deviceCode) return

    initializeDeviceAuth()
  }, [isAuthenticated, authStatus])

  const handleAuthorize = useCallback(async () => {
    if (!captchaToken) {
      return
    }
    await confirmDeviceAuthorization(captchaToken)
  }, [captchaToken, confirmDeviceAuthorization])

  return (
    <>
      <Menu />
      <div className="auth-page">
        <div className="auth-container">
          <div className="auth-card">
            <h1 className="auth-title">Authorize Agent</h1>

            {/* Экран логина */}
            {!isAuthenticated && (
              <PluginAuthLoginSection
                githubIconSrc={githubIcon}
                googleIconSrc={googleIcon}
                isLoading={isLoading}
                loginRedirectUrl={loginRedirectUrl}
                onOAuth={(provider) => authorizeWithOAuth(provider)}
              />
            )}

            {/* Экран авторизации девайса */}
            {isAuthenticated && !isAuthorized && authStatus === 'pending' && (
              <div className="agent-auth-section">
                <div className="authorization-status">
                  <div className="user-info">
                    {userInfo.avatar && (
                      <img 
                        src={userInfo.avatar} 
                        alt="User avatar" 
                        className="user-avatar"
                      />
                    )}
                    <div className="user-details">
                      <p className="user-name">{userInfo.name || 'User'}</p>
                      <p className="user-email">{userInfo.email || 'No email'}</p>
                    </div>
                  </div>
                </div>

                {verificationUrl && userCode && (
                  <div className="authorization-prompt">
                    <p className="info-text">
                      Your authorization code:
                    </p>
                    <div className="code-display">
                      <code>{userCode}</code>
                      <button
                        className="copy-btn"
                        onClick={() => {
                          navigator.clipboard.writeText(userCode)
                        }}
                        title="Copy code"
                      >
                        📋
                      </button>
                    </div>
                    <p className="info-text small">
                      Share this code with your device to authorize
                    </p>
                  </div>
                )}

                <PluginAuthAuthorizeSection
                  avatarSrc={userInfo.avatar || flashIcon}
                  captchaToken={captchaToken}
                  email={userInfo.email || ''}
                  isLoading={isLoading}
                  name={userInfo.name || 'User'}
                  onCaptchaChange={setCaptchaToken}
                  userCode={userCode}
                  turnstileSiteKey={turnstileSiteKey}
                  onAuthorize={handleAuthorize}
                />
              </div>
            )}

            {/* Экран успеха */}
            {isAuthorized && authStatus === 'authorized' && (
              <PluginAuthSuccessSection 
                onClose={() => window.close()} 
              />
            )}

            {/* Экран ошибки/истечения */}
            {authStatus === 'expired' && (
              <div className="agent-auth-error">
                <p>Authorization request expired</p>
                <button 
                  onClick={() => window.location.reload()}
                  className="retry-btn"
                >
                  Try Again
                </button>
              </div>
            )}

            {authStatus === 'denied' && error && (
              <div className="agent-auth-error">
                <p>{error}</p>
                <button 
                  onClick={() => window.location.reload()}
                  className="retry-btn"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Алерт ошибки */}
            <PluginAuthErrorAlert message={error} />
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default AgentAuth