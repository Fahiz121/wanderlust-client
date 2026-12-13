import { headers } from "next/headers";
import { auth } from "./auth";

export const getTokenFromServer = async () => {
  const requestHeaders = await headers();

  const jwtToken = await auth.api.getToken({
    headers: requestHeaders,
  });

  // console.log(jwtToken);

  const token = jwtToken?.token;
  return token;
};
