interface IGrecaptchaRenderParams {
  sitekey: string;
  callback: () => void;
  "expired-callback": () => void;
  "error-callback": () => void;
}

interface IGrecaptcha {
  render: (el: HTMLElement, params: IGrecaptchaRenderParams) => number;
  reset: (widgetId: number) => void;
  getResponse: (widgetId: number) => string;
}

interface WindowWithGrecaptcha extends Window {
  grecaptcha?: IGrecaptcha;
}

type VersionModalView = "news" | "form" | "done";

export type {
  IGrecaptcha,
  IGrecaptchaRenderParams,
  WindowWithGrecaptcha,
  VersionModalView,
};
