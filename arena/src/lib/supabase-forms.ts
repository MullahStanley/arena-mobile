const SUPABASE_URL = 'https://c--830a107b-670d-44c7-a276-2612fb5771cd-prod.lovable.cloud';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_xenJ5aa4n216-eAiLZMyWQ_bbxE7B2O';

export type ContactRole =
  | 'estate_manager'
  | 'committee_member'
  | 'developer'
  | 'resident'
  | 'other';

export type RooftopAvailability = 'available' | 'limited' | 'unknown';
export type CarportAvailability = 'available' | 'limited' | 'none' | 'unknown';
export type BackupNeed = 'lighting' | 'wifi' | 'fridge' | 'tv' | 'security' | 'home_office';

export interface EstateEnquiryInput {
  requestType: 'site_visit' | 'suitability';
  estateName: string;
  location: string;
  homeCount: number;
  contactRole: ContactRole;
  rooftops?: RooftopAvailability;
  carports?: CarportAvailability;
  backupNeeds?: BackupNeed[];
  contactName: string;
  phone: string;
  email: string;
  notes?: string;
  consent: boolean;
}

export interface ResidentInterestInput {
  contactName: string;
  phone: string;
  estateName: string;
  location: string;
  email?: string;
  isResident: boolean;
  consent: boolean;
}

export interface SubmissionResult {
  ok: boolean;
  message: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_RE = /^[+0-9() .-]+$/;

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return trimmed.length > 0 && trimmed.length <= 254 && EMAIL_RE.test(trimmed);
}

export function isValidPhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (trimmed.length < 7 || trimmed.length > 30 || !PHONE_CHARS_RE.test(trimmed)) {
    return false;
  }
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7;
}

async function postToSupabase(table: string, body: Record<string, unknown>): Promise<Response> {
  return fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(body),
  });
}

export async function submitEstateEnquiry(input: EstateEnquiryInput): Promise<SubmissionResult> {
  if (input.estateName.trim().length < 2 || input.estateName.trim().length > 150) {
    return { ok: false, message: 'Please enter your estate name (2–150 characters).' };
  }
  if (input.location.trim().length < 2 || input.location.trim().length > 200) {
    return { ok: false, message: 'Please enter the estate location.' };
  }
  if (!Number.isInteger(input.homeCount) || input.homeCount < 1 || input.homeCount > 100000) {
    return { ok: false, message: 'Please enter a valid number of homes.' };
  }
  if (input.requestType === 'suitability') {
    if (!input.rooftops || !input.carports || !input.backupNeeds?.length) {
      return {
        ok: false,
        message: 'Please select rooftop availability, carports, and at least one backup need.',
      };
    }
  }
  if (input.contactName.trim().length < 2 || input.contactName.trim().length > 100) {
    return { ok: false, message: 'Please enter your full name.' };
  }
  if (!isValidPhone(input.phone)) {
    return { ok: false, message: 'Please enter a valid phone number (at least 7 digits).' };
  }
  if (!isValidEmail(input.email)) {
    return { ok: false, message: 'Please enter a valid email address.' };
  }
  if (!input.consent) {
    return { ok: false, message: 'Please confirm consent so ARENA can follow up.' };
  }

  try {
    const res = await postToSupabase('estate_enquiries', {
      request_type: input.requestType,
      estate_name: input.estateName.trim(),
      location: input.location.trim(),
      home_count: input.homeCount,
      contact_role: input.contactRole,
      rooftops: input.rooftops ?? null,
      carports: input.carports ?? null,
      backup_needs: input.backupNeeds ?? null,
      contact_name: input.contactName.trim(),
      phone: input.phone.trim(),
      email: input.email.trim().toLowerCase(),
      notes: input.notes?.trim() || null,
      consent: true,
    });

    if (!res.ok) {
      return {
        ok: false,
        message: 'Could not submit right now. Please try WhatsApp or email Energy@arenagh2.com.',
      };
    }

    return {
      ok: true,
      message:
        input.requestType === 'suitability'
          ? 'Assessment request received. ARENA will review your estate details and follow up.'
          : 'Site visit request received. Wilson or a team member will reach out shortly.',
    };
  } catch {
    return {
      ok: false,
      message: 'Network error while submitting. You can also reach us directly on WhatsApp.',
    };
  }
}

export async function submitResidentInterest(
  input: ResidentInterestInput
): Promise<SubmissionResult> {
  if (input.contactName.trim().length < 2 || input.contactName.trim().length > 100) {
    return { ok: false, message: 'Please enter your name.' };
  }
  if (!isValidPhone(input.phone)) {
    return { ok: false, message: 'Please enter a valid phone number (at least 7 digits).' };
  }
  if (input.estateName.trim().length < 2 || input.estateName.trim().length > 150) {
    return { ok: false, message: 'Please enter your estate name.' };
  }
  if (input.location.trim().length < 2 || input.location.trim().length > 200) {
    return { ok: false, message: 'Please enter your estate location.' };
  }
  if (input.email && input.email.trim().length > 0 && !isValidEmail(input.email)) {
    return { ok: false, message: 'Please enter a valid email address or leave it blank.' };
  }
  if (!input.isResident) {
    return { ok: false, message: 'Please confirm you live in a gated community.' };
  }
  if (!input.consent) {
    return { ok: false, message: 'Please confirm consent so ARENA can contact you.' };
  }

  try {
    const res = await postToSupabase('resident_interests', {
      contact_name: input.contactName.trim(),
      phone: input.phone.trim(),
      estate_name: input.estateName.trim(),
      location: input.location.trim(),
      email: input.email?.trim().toLowerCase() || null,
      is_resident: true,
      consent: true,
    });

    if (!res.ok) {
      return {
        ok: false,
        message: 'Could not submit right now. Please try WhatsApp or email Energy@arenagh2.com.',
      };
    }

    return {
      ok: true,
      message: "Interest recorded! We'll be in touch with information for your community.",
    };
  } catch {
    return {
      ok: false,
      message: 'Network error while submitting. You can also reach us directly on WhatsApp.',
    };
  }
}

export async function submitNewsletter(email: string, consent: boolean): Promise<SubmissionResult> {
  if (!isValidEmail(email)) {
    return { ok: false, message: 'Please enter a valid email address.' };
  }
  if (!consent) {
    return { ok: false, message: 'Please confirm you would like to receive ARENA updates.' };
  }

  try {
    const res = await postToSupabase('newsletter_subscribers', {
      email: email.trim().toLowerCase(),
      consent: true,
    });

    if (res.ok) {
      return { ok: true, message: 'Subscribed! Thank you for staying connected with ARENA.' };
    }

    const text = await res.text().catch(() => '');
    if (text.includes('23505')) {
      return { ok: true, message: 'You are already subscribed to ARENA updates.' };
    }

    return { ok: false, message: 'Could not subscribe right now. Please try again later.' };
  } catch {
    return { ok: false, message: 'Network error while subscribing. Please try again later.' };
  }
}
