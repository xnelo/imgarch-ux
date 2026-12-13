import { NextRequest, NextResponse } from "next/server";
import logger from '@/lib/logger';
import { getSession, refreshUserTokens } from '@/lib/lib';
import { decodeJwt, } from "jose";

const EXPIRY_BUFFER_TIME_SECONDS:number = 300; // 5 Minutes
const LOGOUT_URL:string = '/auth/logout';

export default async function proxy(request: NextRequest) {
  logger.info("Checking auth proxy running.");
  const session = await getSession();
  if (session.access_token === undefined) {
    logger.warn("Unable to get session token. Redirecting to login.");
    return NextResponse.redirect(new URL(LOGOUT_URL, request.url));
  }

  try{
    const payload = decodeJwt(session.access_token);
    if (payload.exp === undefined) {
      logger.info("No expiration date in token. Redirecting to login.");
      return NextResponse.redirect(new URL(LOGOUT_URL, request.url));
    }

    const expireAt:number = Number(payload.exp);
    logger.debug("Token Expiration: " + expireAt);

    const refreshExpiry:number = expireAt - EXPIRY_BUFFER_TIME_SECONDS;
    logger.debug("Token Refresh Buffer: " + refreshExpiry);

    const currentDate:number = Date.now() / 1000;
    logger.debug("Current Time: " + currentDate);

    if (expireAt <= currentDate) {
      logger.debug("Token expired. You must re-login");

      return NextResponse.redirect(new URL(LOGOUT_URL, request.url));
    } else if (refreshExpiry <= currentDate) {
      logger.debug("Token about to expired. Refreshing token.");
      if (session.refresh_token !== undefined) {
        logger.debug("Updating token");
        const updatedTokens = await refreshUserTokens(session.refresh_token);
        session.access_token = updatedTokens.accessToken;
        session.refresh_token = updatedTokens.refreshToken;
        await session.save();
        return NextResponse.next();
      }
      return NextResponse.redirect(new URL(LOGOUT_URL, request.url));
    }
    return NextResponse.next();
  } catch(error){
    logger.error("LOG ERROR: " + error);
    return NextResponse.redirect(new URL(LOGOUT_URL, request.url));
  }
}

export const config = {
  matcher: ['/main/:path*'],
}