import { createChallenge, randomInt } from 'altcha-lib';
import { deriveHmacKeySecret, verify } from 'altcha-lib/frameworks/shared';
import { deriveKey } from 'altcha-lib/algorithms/pbkdf2';
import { redis } from '#lib/server/redis';
import ms from 'ms';

const expiresIn = ms('10m');
// the widget stores its solved payload in this cookie (see `setCookie` in the challenge)
export const altchaCookie = { name: 'altcha', path: '/' };

const hmacSignatureSecret = process.env.HMAC_SECRET ?? 'secret';
const hmacKeySignatureSecret = await deriveHmacKeySecret(hmacSignatureSecret);

const store = {
	get: (key: string) => redis.get(`website:altcha:${key}`),
	set: (key: string) => redis.set(`website:altcha:${key}`, 1, { ex: Math.floor(expiresIn / 1000) })
};

export async function createAltchaChallenge() {
	const challenge = await createChallenge({
		deriveKey,
		hmacSignatureSecret,
		hmacKeySignatureSecret,
		algorithm: 'PBKDF2/SHA-256',
		cost: 5_000,
		counter: randomInt(5_000, 10_000),
		expiresAt: new Date(Date.now() + expiresIn)
	});

	return { configuration: { setCookie: altchaCookie }, ...challenge };
}

/** Verifies the payload the widget stored in the cookie; a missing payload (no JS) fails. */
export const verifyAltcha = (payload: string | undefined) =>
	verify(payload, deriveKey, hmacSignatureSecret, hmacKeySignatureSecret, store);
