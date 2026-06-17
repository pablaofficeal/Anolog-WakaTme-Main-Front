export const API_CONFIG = {
  BASE_URL: 'https://b684-78-82-232-52.ngrok-free.app/main/api/v1',
  AUTH_ENDPOINTS: {
    LOGIN: "/start/login",
    REGISTER: "/start/register",
    GOOGLE: "/start/google",
    GITHUB: "/start/github",
  },
  API_CALLBACKS: {
    GOOGLE: "/start/google/callback",
    GITHUB: "/start/github/callback",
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

private_routes:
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
*/