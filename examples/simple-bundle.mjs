import { validateBundle } from '../validate.mjs';
import { fixture } from './fixture.mjs';

const demo = fixture();
console.log('Synthetic independent snapshots', validateBundle(demo.bundle, demo));
demo.responses.delete('response_b');
console.log('Payment succeeded but response is missing', validateBundle(demo.bundle, demo));
