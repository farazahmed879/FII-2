'use server';

import { AuthData } from '@/types';
import { cookies } from 'next/headers';


export const getSession = async (): Promise<AuthData | null> => {
	const cookieStore = cookies();
	const session = cookieStore.get('currentUser');

	if (session?.value) {
		return JSON.parse(session.value) as AuthData;
	}

	return null;
};

export const setSession = async (session: AuthData) => {
	const cookieStore = cookies();
	cookieStore.set('currentUser', JSON.stringify(session));
};

export const removeSession = async () => {
	const cookieStore = cookies();
	cookieStore.delete('currentUser');
};