import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
	const currentUser = request.cookies.get('currentUser')?.value


	// if login then don't go to login page
	if (currentUser && (
		request.nextUrl.pathname.startsWith('/login') ||
		request.nextUrl.pathname.startsWith('/forgot-password') ||
		request.nextUrl.pathname.startsWith('/reset-password')
	)) {
		return Response.redirect(new URL('/', request.url))
	}

	// if not login and open reservation list page then redirect to login page
	if (!currentUser && request.nextUrl.pathname.startsWith('/profile')) {
		return Response.redirect(new URL('/login', request.url))
	}
}

export const config = {
	matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}