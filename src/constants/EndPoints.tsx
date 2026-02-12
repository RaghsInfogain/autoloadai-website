export const BASE_URL = {
    MAIN_API: "https://autoloadai.com:8082/",
    MANAGEMENT_API: "https://autoloadai.com:8084/api/v1/",
    MANAGEMENT_API_LOGIN: "https://autoloadai.com:8084/",
    PERFORMANCE_API: "https://autoloadai.com:8083/api/perf/",
    LOCALHOST_API: "http://localhost:8084/api/perf/"
}

export const END_POINTS = {
  LOGIN_API: BASE_URL.MANAGEMENT_API_LOGIN+"auth/login",
  SIGN_UP_API:BASE_URL.MAIN_API +"auth/register",
  USERS_API: `${BASE_URL}/users`,
};