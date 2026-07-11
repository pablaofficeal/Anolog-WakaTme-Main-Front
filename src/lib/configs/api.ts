export const API_CONFIG = {
  BASE_URL: 'https://api.testingmyproject.space/main/api/v1',
  AUTH_ENDPOINTS: {
    LOGIN: "/start/login",
    REGISTER: "/start/register",
    GOOGLE: "/start/google",
    GITHUB: "/start/github",
    AGENT_AUTH: "/start/device/auth/desktop/agent/init",
    AGENT_AUTH_POLL: "/start/device/auth/desktop/agent/poll",
  },
  BILLING_ENDPOINTS: {
    TEAM_BILLING: "/create/team/subscription",
    INDIVIDUAL_BILLING: "/create/subscription",
    LIST_SUBSCRIPTIONS: "/get/list/plans",
  },
  API_CALLBACKS: {
    GOOGLE: "/start/google/callback",
    GITHUB: "/start/github/callback",
    AGENT_AUTH_AUTHORIZE: "/start/device/auth/desktop/agent/authorize",
  },
  API_PUBLIC: {
    TIME: "/get/public/time",
  },
  API_TELEMETRY: {
    WEB_TELEMETRY: "/start/web-telemetry",
  },
  API_PROFILE: {
    GET_MY_PROFILE_INFO: "/get/my/profile/info",
    EDIT_MY_NAME: "/edit/my/name",
    UPLOAD_MY_AVATAR: "/upload/avatar",
    CREATE_MY_BIO: "/create/my/bio",
    DELETE_MY_ACCOUNT: "/start/delete/my/account",
    STOP_DELETE_MY_ACCOUNT: "/stop/delete/my/account",
  },
};

/*
public_routes:
  - path: /main/api/v1/start/login
    method: POST
    target: ${microservices_hosts.auth}
    timeout: ${microservices_hosts.auth.timeout}
    prefix: /api/v1/auth/start/auth/login

  - path: /main/api/v1/get/list/plans
    method: GET
    target: ${microservices_hosts.billing}
    timeout: ${microservices_hosts.billing.timeout}
    prefix: /api/v1/main/billing/get/list/plans

  - path: /main/api/v1/start/register
    method: POST
    target: ${microservices_hosts.auth}
    timeout: ${microservices_hosts.auth.timeout}
    prefix: /api/v1/auth/start/auth/register

  - path: /main/api/v1/start/google
    method: GET
    target: ${microservices_hosts.auth}
    timeout: ${microservices_hosts.auth.timeout}
    prefix: /api/v1/auth/start/auth/google

  - path: /main/api/v1/start/google/callback
    method: GET
    target: ${microservices_hosts.auth}
    timeout: ${microservices_hosts.auth.timeout}
    prefix: /api/v1/auth/start/auth/google/callback

  - path: /main/api/v1/start/github
    method: GET
    target: ${microservices_hosts.auth}
    timeout: ${microservices_hosts.auth.timeout}
    prefix: /api/v1/auth/start/auth/github

  - path: /main/api/v1/start/github/callback
    method: GET
    target: ${microservices_hosts.auth}
    timeout: ${microservices_hosts.auth.timeout}
    prefix: /api/v1/auth/start/auth/github/callback

  - path: /main/api/v1/get/public/time
    method: GET
    target: ${microservices_hosts.public}
    timeout: ${microservices_hosts.public.timeout}
    prefix: /api/v1/main/public/get/public/time

  - path: /main/api/v1/start/web-telemetry
    method: POST
    target: ${microservices_hosts.telemetry}
    timeout: ${microservices_hosts.telemetry.timeout}
    prefix: /api/v1/main/telemetry/start/web-telemetry

  - path: /main/api/v1/webhooks/stripe
    method: POST
    target: ${microservices_hosts.billing}
    timeout: ${microservices_hosts.billing.timeout}
    prefix: /api/v1/main/billing/webhooks/stripe

  - path: /main/api/v1/public/github/svg/:userUUID
    method: GET
    target: ${microservices_hosts.svg}
    timeout: ${microservices_hosts.svg.timeout}
    prefix: /api/v1/svg/generator/apis/public/github/svg/:userUUID
    
  - path: /main/api/v1/start/auth/2fa/verify
    method: POST
    target: ${microservices_hosts.auth}
    timeout: ${microservices_hosts.auth.timeout}
    prefix: /api/v1/auth/start/auth/2fa/verify

  - path: /main/api/v1/start/device/auth/init
    method: POST
    target: ${microservices_hosts.auth}
    timeout: ${microservices_hosts.auth.timeout}
    prefix: /api/v1/auth/start/device/auth/init

  - path: /main/api/v1/start/device/auth/poll
    method: GET
    target: ${microservices_hosts.auth}
    timeout: ${microservices_hosts.auth.timeout}
    prefix: /api/v1/auth/start/device/auth/poll

  - path: /main/api/v1/start/device/auth/desktop/agent/init
    method: POST
    target: ${microservices_hosts.auth}
    timeout: ${microservices_hosts.auth.timeout}
    prefix: /api/v1/auth/start/device/auth/desktop/agent/init

  - path: /main/api/v1/start/device/auth/desktop/agent/poll
    method: GET
    target: ${microservices_hosts.auth}
    timeout: ${microservices_hosts.auth.timeout}
    prefix: /api/v1/auth/start/device/auth/desktop/agent/poll

private_routes:
  - path: /main/api/v1/start/device/auth/authorize
    method: POST
    target: ${microservices_hosts.auth}
    timeout: ${microservices_hosts.auth.timeout}
    prefix: /api/v1/auth/start/device/auth/authorize

  - path: /main/api/v1/get/my/profile/info
    method: GET
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/get/my/profile/info

  - path: /main/api/v1/edit/my/name
    method: POST
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/edit/my/name

  - path: /main/api/v1/upload/avatar
    method: POST
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/upload/avatar

  - path: /main/api/v1/create/my/bio
    method: POST
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/create/my/bio

  - path: /main/api/v1/update/my/bio
    method: PUT
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/update/my/bio

  - path: /main/api/v1/delete/my/bio
    method: DELETE
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/delete/my/bio

  - path: /main/api/v1/get/my/bio
    method: GET
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/get/my/bio

  - path: /main/api/v1/start/delete/my/account
    method: POST
    target: ${microservices_hosts.delete_users}
    timeout: ${microservices_hosts.delete_users.timeout}
    prefix: /v1/api/start/users/delete/

  - path: /main/api/v1/stop/delete/my/account
    method: POST
    target: ${microservices_hosts.delete_users}
    timeout: ${microservices_hosts.delete_users.timeout}
    prefix: /v1/api/stop/delete/my/account/

  - path: /main/api/v1/sync/activities
    method: POST
    target: ${microservices_hosts.tracking}
    timeout: ${microservices_hosts.tracking.timeout}
    prefix: /api/v1/main/tracking/sync/activities

  - path: /main/api/v1/create/activity
    method: POST
    target: ${microservices_hosts.tracking}
    timeout: ${microservices_hosts.tracking.timeout}
    prefix: /api/v1/main/tracking/create/activity

  - path: /main/api/v1/get/my/dashboard/stats
    method: GET
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/get/my/dashboard/stats

  - path: /main/api/v1/get/my/project/stats
    method: GET
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/get/my/project/stats

  - path: /main/api/v1/get/my/stats
    method: POST
    target: ${microservices_hosts.ws}
    timeout: ${microservices_hosts.ws.timeout}
    prefix: /api/v1/main/web/socket/get/stats

  - path: /main/api/v1/sync/activities/desktop
    method: POST
    target: ${microservices_hosts.tracking}
    timeout: ${microservices_hosts.tracking.timeout}
    prefix: /api/v1/main/tracking/sync/activities/desktop

  - path: /main/api/v1/create/activity/desktop
    method: POST
    target: ${microservices_hosts.tracking}
    timeout: ${microservices_hosts.tracking.timeout}
    prefix: /api/v1/main/tracking/create/activity/desktop

  - path: /main/api/v1/get/my/dashboard/stats/desktop
    method: GET
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/get/my/dashboard/stats/desktop

  - path: /main/api/v1/create/subscription
    method: POST
    target: ${microservices_hosts.billing}
    timeout: ${microservices_hosts.billing.timeout}
    prefix: /api/v1/main/billing/create/subscription

  - path: /main/api/v1/create/team/subscription
    method: POST
    target: ${microservices_hosts.billing}
    timeout: ${microservices_hosts.billing.timeout}
    prefix: /api/v1/main/billing/create/team/subscription

  - path: /main/api/v1/list/subscriptions
    method: POST
    target: ${microservices_hosts.billing}
    timeout: ${microservices_hosts.billing.timeout}
    prefix: /api/v1/main/billing/list/subscriptions

  - path: /main/api/v1/create/my/svg
    method: POST
    target: ${microservices_hosts.svg}
    timeout: ${microservices_hosts.svg.timeout}
    prefix: /api/v1/svg/generator/apis/create/my/svg

  - path: /main/api/v1/get/users/svg/:userUUID
    method: GET
    target: ${microservices_hosts.svg}
    timeout: ${microservices_hosts.svg.timeout}
    prefix: /api/v1/svg/generator/apis/get/users/svg/:userUUID

  - path: /main/api/v1/get/users/svg/url/:userUUID
    method: GET
    target: ${microservices_hosts.svg}
    timeout: ${microservices_hosts.svg.timeout}
    prefix: /api/v1/svg/generator/apis/get/users/svg/url/:userUUID

  - path: /main/api/v1/share/my/svg
    method: GET
    target: ${microservices_hosts.svg}
    timeout: ${microservices_hosts.svg.timeout}
    prefix: /api/v1/svg/generator/apis/share/my/svg

  - path: /main/api/v1/get/my/activity/history
    method: GET
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/get/my/activity/history

  - path: /main/api/v1/get/my/language/stats
    method: GET
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/get/my/language/stats

  - path: /main/api/v1/start/enable/2fa
    method: POST
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/start/enable/2fa

  - path: /main/api/v1/start/disable/2fa
    method: POST
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/start/disable/2fa

  - path: /main/api/v1/get/my/2fa/status
    method: GET
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/get/my/2fa/status

  - path: /main/api/v1/start/setup/2fa
    method: POST
    target: ${microservices_hosts.backend}
    timeout: ${microservices_hosts.backend.timeout}
    prefix: /api/v1/main/backend/start/setup/2fa

  - path: /main/api/v1/create/team/dashboard
    method: POST
    target: ${microservices_hosts.team}
    timeout: ${microservices_hosts.team.timeout}
    prefix: /api/v1/main/team/create/team/dashboard

  - path: /main/api/v1/get/all/my/dashboards
    method: GET
    target: ${microservices_hosts.team}
    timeout: ${microservices_hosts.team.timeout}
    prefix: /api/v1/main/team/get/all/my/dashboards

  - path: /main/api/v1/get/all/users/dashboard
    method: GET
    target: ${microservices_hosts.team}
    timeout: ${microservices_hosts.team.timeout}
    prefix: /api/v1/main/team/get/all/users/dashboard

  - path: /main/api/v1/start/device/auth/desktop/agent/authorize
    method: POST
    target: ${microservices_hosts.auth}
    timeout: ${microservices_hosts.auth.timeout}
    prefix: /api/v1/auth/start/device/auth/desktop/agent/authorize
*/