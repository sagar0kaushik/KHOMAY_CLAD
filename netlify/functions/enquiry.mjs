import { enquiry } from '../../server/enquiry.mjs';
export default request => enquiry(request);
export const config = { path: '/api/enquiry' };
