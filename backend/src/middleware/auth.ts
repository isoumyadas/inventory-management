import { Request, Response, NextFunction } from 'express';
import { auth, Session, User } from '../auth';

// Extend Express Request type
declare global {
  namespace Express {
    interface Request {
      session?: Session;
      user?: User;
      userId?: string;
    }
  }
}

// Session middleware - validates session and attaches to request
export const sessionMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get session from cookie or authorization header
    const sessionCookie = req.cookies?.['better-auth.session_cookie'];
    const authHeader = req.headers.authorization;

    let sessionToken: string | undefined;

    if (sessionCookie) {
      sessionToken = sessionCookie;
    } else if (authHeader?.startsWith('Bearer ')) {
      sessionToken = authHeader.substring(7);
    }

    if (!sessionToken) {
      // No session token, continue without attaching session
      return next();
    }

    // Validate session using better-auth API
    const session = await auth.api.getSession({
      headers: req.headers as any,
    });

    if (session) {
      req.session = session.session;
      req.user = session.user;
      req.userId = session.user.id;
    }

    next();
  } catch (error) {
    // Session validation failed, continue without session
    next();
  }
};

// Require authentication - returns 401 if not authenticated
export const requireAuth = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.userId) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required',
    });
  }
  next();
};

// Attach user info to request for filtering data
export const attachUser = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Make userId available for data filtering
  if (req.userId) {
    res.locals.userId = req.userId;
  }
  next();
};

// Optional auth - attaches session if available but doesn't require it
export const optionalAuth = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Session already attached by sessionMiddleware if available
  next();
};