// Login tokens and payment secrets arrive in the address. The first script in
// index.html moves them out of it, into this history entry's state, before
// Google Analytics or Meta Pixel load, because both send the full address.
// The history state survives a page refresh and is gone after navigating away.
type PrivateParam = 'token' | 'userId' | 'payment_intent_client_secret';

export const getPrivateParam = (name: PrivateParam): string | null =>
  window.history.state?.privateParams?.[name] ?? null;
