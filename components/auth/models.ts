interface IAuthRes {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  message: string;
  status: string;
  token_type: string;
  user_id: number;
}

interface WindowWithCallbacks extends Window {
  recaptchaCallback?: Function;
  recaptchaExpiredCallback?: Function;
  recaptchaErrorCallback?: Function;
}

export type { IAuthRes, WindowWithCallbacks };
