import { emailEnv } from "@/lib/env";

export type EmailMessage = {
  subject: string;
  text: string;
  replyTo: string;
};

/** Anything that can deliver an enquiry. Swap providers by adding another implementation. */
export interface EmailProvider {
  send(message: EmailMessage): Promise<void>;
}

/** Resend over its HTTP API. No SDK is needed for a single call. */
class ResendProvider implements EmailProvider {
  constructor(private readonly config: { apiKey: string; to: string; from: string }) {}

  async send(message: EmailMessage) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: this.config.from,
        to: [this.config.to],
        reply_to: message.replyTo,
        subject: message.subject,
        text: message.text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      throw new Error(`Resend responded ${response.status}: ${await response.text()}`);
    }
  }
}

/** The configured provider, or null when email delivery has not been set up. */
export function getEmailProvider(): EmailProvider | null {
  const config = emailEnv();
  return config ? new ResendProvider(config) : null;
}
