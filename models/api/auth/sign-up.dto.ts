interface SignUpReqDto {
  email: string;
  password: string;
  name: string;
  organizationTypeId: string | number;
  organizationName: string;
  captcha: boolean;
}

interface SignUpResSuccessDto {
  access_token: string;
  expires_in: number;
  message: string;
  status: string;
  token_type: string;
}

interface SignUpResErrorDto {
  status: string;
  message: string;
}

export type { SignUpResErrorDto, SignUpReqDto, SignUpResSuccessDto };
