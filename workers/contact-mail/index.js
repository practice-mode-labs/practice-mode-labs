import { WorkerEntrypoint } from "cloudflare:workers";

// Cloudflare Pages can't send mail itself, so functions/api/contact.js hands each message to this Worker.
// It has no public address. CONTACT_TO is a secret and must be a verified destination address on the account.
export default class ContactMail extends WorkerEntrypoint {
  async send(message) {
    await this.env.EMAIL.send({ ...message, to: this.env.CONTACT_TO });
  }

  fetch() {
    return new Response(null, { status: 404 });
  }
}
