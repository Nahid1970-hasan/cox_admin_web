const host = import.meta.env.VITE_HOST ?? "localhost";
const port = import.meta.env.VITE_PORT ?? "8080";

export const config = {
  URL: `http://${host}:${port}`,
  path: "/green-services/webapi/restservice_post",
};
