interface ForgetPasswordReqDto {
  email: string;
}

interface ForgetPasswordResSuccessDto {
  message: string;
  status: string;
}

interface ForgetPasswordResErrorDto {
  message: string;
  status: string;
}

export type {
  ForgetPasswordReqDto,
  ForgetPasswordResErrorDto,
  ForgetPasswordResSuccessDto,
};
