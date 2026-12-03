import { ActionError, defineAction } from 'astro:actions';
import { z } from 'astro/zod';
import { Resend } from 'resend';
import { topicMap } from '#lib/utils/contact-topics';
import { isValidEmail, isValidName, isValidPhoneOrEmpty } from '#lib/utils/contact-validation';
import { altchaCookie, verifyAltcha } from '#lib/server/altcha';

export const server = {
	contact: defineAction({
		accept: 'form',
		input: z.object({
			topic: z.string(),
			name: z.string().refine(isValidName, 'Please enter a valid name'),
			email: z.string().refine(isValidEmail, 'Please enter a valid email'),
			// Astro turns empty form fields into null
			phone: z
				.string()
				.nullable()
				.transform((value) => value ?? '')
				.refine(isValidPhoneOrEmpty, 'Please enter a valid phone number'),
			message: z.string().refine((value) => value.trim() !== '', 'Please enter a message')
		}),
		handler: async ({ topic, name, email, phone, message }, { cookies }) => {
			const payload = cookies.get(altchaCookie.name)?.value;
			cookies.delete(altchaCookie.name, { path: altchaCookie.path });

			// no payload (e.g. no JavaScript) fails here on purpose: there is no captcha-free path
			const { error: captchaError } = await verifyAltcha(payload);
			if (captchaError) {
				console.error(captchaError);
				throw new ActionError({ code: 'BAD_REQUEST', message: 'captcha' });
			}

			const { subject, recipient } = topicMap[topic] || topicMap['general'];
			const resend = new Resend(process.env.RESEND_API_KEY);

			const { error } = await resend.emails.send({
				from: `[Contact Form] ${name} <no-reply@essencia.life>`,
				replyTo: `${name} <${email}>`,
				to: `${recipient}@essencia.life`,
				subject,
				text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage:\n${message}`
			});

			if (error) {
				console.error(error);
				throw new ActionError({ code: 'INTERNAL_SERVER_ERROR', message: 'send' });
			}
		}
	})
};
