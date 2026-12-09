import {httpServerHandler} from 'cloudflare:node';
import {env} from 'cloudflare:workers';
import {createIntegrationServer} from './server.mjs';

export default httpServerHandler(createIntegrationServer({
  paceKey: env.PACE_PARTNER_API_KEY?.trim(),
  paceUrl: env.PACE_API_URL,
  ghostingUrl: env.GHOSTING_API_URL,
}));
