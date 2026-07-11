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
import './css/forms.css'
import './css/auth.css'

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

            {/* Login screen */}
            {!isAuthenticated && (
              <PluginAuthLoginSection
                githubIconSrc={githubIcon}
                googleIconSrc={googleIcon}
                isLoading={isLoading}
                loginRedirectUrl={loginRedirectUrl}
                onOAuth={(provider) => authorizeWithOAuth(provider)}
              />
            )}

            {/* Device authorize form (minimal) */}
            {isAuthenticated && !isAuthorized && authStatus === 'pending' && (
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
            )}

            {/* Success screen */}
            {isAuthorized && authStatus === 'authorized' && (
              <PluginAuthSuccessSection onClose={() => window.close()} />
            )}

            <PluginAuthErrorAlert message={error} />
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default AgentAuth