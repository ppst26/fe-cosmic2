export type SignUpStep = 1 | 2;

export interface SignUpStepOneData {
  phone: string;
  password: string;
  confirmPassword: string;
}

export interface SignUpStepTwoData {
  firstName: string;
  lastName: string;
  bankAccountNumber: string;
  bankId: string | null;
  channelId: string | null;
}

export interface RegisterRequestBody {
  phone: string;
  password: string;
  firstName: string;
  lastName: string;
  bankAccountNumber: string;
  bankId: string;
  channelId: string;
}
