import { SITE_COPY } from "./content";

export type LeadData = {
  fullName: string;
  email: string;
  whatsapp: string;
  businessName: string;
  website: string;
  message: string;
  companyWebsite: string;
};

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
};

type Fetcher = typeof fetch;

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export type LeadSubmissionErrorCode =
  | "configuration"
  | "network"
  | "invalid-response"
  | "service"
  | "spam";

export class LeadSubmissionError extends Error {
  constructor(
    public readonly code: LeadSubmissionErrorCode,
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "LeadSubmissionError";
  }
}

export async function submitLead(
  data: LeadData,
  fetcher: Fetcher = fetch,
): Promise<void> {
  if (data.companyWebsite) {
    throw new LeadSubmissionError(
      "spam",
      "Submission rejected by spam protection.",
    );
  }

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    throw new LeadSubmissionError(
      "configuration",
      "Web3Forms is not configured. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY.",
    );
  }

  const { companyWebsite: _honeypot, ...lead } = data;
  void _honeypot;

  let response: Response;

  try {
    response = await fetcher(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: SITE_COPY.form.notificationSubject,
        name: lead.fullName,
        email: lead.email,
        whatsapp: lead.whatsapp,
        business_name: lead.businessName,
        website: lead.website,
        message: lead.message,
      }),
    });
  } catch {
    throw new LeadSubmissionError(
      "network",
      "The browser could not reach the Web3Forms API.",
    );
  }

  let result: Web3FormsResponse | null = null;

  try {
    result = (await response.json()) as Web3FormsResponse;
  } catch {
    throw new LeadSubmissionError(
      "invalid-response",
      `Web3Forms returned an invalid response (HTTP ${response.status}).`,
      response.status,
    );
  }

  if (!response.ok || result.success !== true) {
    throw new LeadSubmissionError(
      "service",
      result.message || `Web3Forms rejected the submission (HTTP ${response.status}).`,
      response.status,
    );
  }
}
