interface LoginReqDto {
  email: string;
  password: string;
  captcha: boolean;
}

interface LoginResSuccessDto {
  access_token: string;
  expires_in: number;
  message: string;
  status: string;
  token_type: string;
}

interface LoginResErrorDto {
  status: string;
  message: string;
}

export type { LoginReqDto, LoginResErrorDto, LoginResSuccessDto };
