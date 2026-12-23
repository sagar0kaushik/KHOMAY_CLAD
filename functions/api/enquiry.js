import { enquiry } from '../../server/enquiry.mjs';
export const onRequest = ({ request, env }) => enquiry(request, env);
