import { defineStore } from "pinia";
import { USER_ID, TOKEN, EMAIL } from "~/utils/const";

type EnumAuth =
  | "LOGIN"
  | "SIGN UP"
  | "FORGET PASSWORD"
  | "SUCCESS RESET PASSWORD"
  | "VERIFY ACCOUNT"
  | "SUCCESS CREATE ACCOUNT"
  | "TERM CONDITION"
  | "EMPTY";

type UseAuthStoreDto = {
  current: EnumAuth;
  token: string | undefined;
  refreshToken: string | undefined;
  email: string | undefined;
  userId: string | undefined;
  sessionId: string | undefined;
  isLoggedIn: boolean;
};

type AuthCookie = {
  email: string;
  token: string;
  user_id: string;
  refresh_token: string;
};

export interface UserInfoDto {
  token: string;
  userId: string;
  email: string;
  refreshToken: string;
}

export const useAuthStore = defineStore("auth", {
  state: (): UseAuthStoreDto => {
    return {
      current: "EMPTY",
      token: undefined,
      refreshToken: undefined,
      email: undefined,
      userId: undefined,
      sessionId: undefined,
      isLoggedIn: false,
    };
  },
  actions: {
    showModal() {
      // Create the button element
      const button = document.createElement("button");
      button.setAttribute("type", "button");
      button.setAttribute("class", "d-none"); // Add 'd-none' class
      button.setAttribute("data-bs-toggle", "modal");
      button.setAttribute("data-bs-target", "#auth-modal");

      // Add an event listener to click the button
      button.addEventListener("click", () => {
        // Remove the button from the "__nuxt" container
        const container = document.getElementById("__nuxt") as HTMLElement;
        container.removeChild(button);
      });

      // Append the button to the "__nuxt" container
      const container = document.getElementById("__nuxt") as HTMLElement;
      container.appendChild(button);

      // Programmatically trigger a click event on the button
      button.click();
    },
    closeModal() {
      const closeButtonEl = document.getElementById("btn-close-modal-auth");
      if (closeButtonEl) closeButtonEl.click();
    },
    onLogin(
      token: string,
      refreshToken: string,
      email: string,
      userId: string,
      cb?: () => void,
    ) {
      if (cb) cb();

      const authCookie = useCookie("auth", {
        sameSite: "strict",
      });

      const data = {
        [TOKEN]: token,
        [REFRESH_TOKEN]: refreshToken,
        [EMAIL]: email,
        [USER_ID]: userId.toString(),
      };

      authCookie.value = JSON.stringify(data);

      // sessionStorage.setItem(TOKEN, token);
      // sessionStorage.setItem(REFRESH_TOKEN, refreshToken);
      // sessionStorage.setItem(EMAIL, email);
      // sessionStorage.setItem(USER_ID, userId.toString());

      this.$state.token = token;
      this.$state.email = email;
      this.$state.userId = userId;
      this.$state.isLoggedIn = true;
      this.closeModal();
    },
    onLogout(callback?: () => void) {
      sessionStorage.clear();
      this.$state.token = undefined;
      this.$state.email = undefined;
      this.$state.userId = undefined;
      this.$state.sessionId = undefined;
      this.$state.isLoggedIn = false;

      const authCookie = useCookie("auth", {
        sameSite: "strict",
      });

      authCookie.value = null;

      if (callback) callback();
    },
    handleCurrent(state: EnumAuth) {
      this.$state.current = state;
    },
    getData(): {
      email: string | undefined;
      token: string | undefined;
      refreshToken: string | undefined;
      userId: string | undefined;
      isLoggedIn: boolean;
    } {
      const { email, token, userId, refreshToken } = this.$state;
      if (process.browser) {
        const authCookie = useCookie("auth", {
          sameSite: "strict",
        });

        const value = Object(authCookie.value) as AuthCookie;

        const browserRefreshToken = value[REFRESH_TOKEN];
        const browserToken = value[TOKEN];
        const browserEmail = value[EMAIL];
        const browserUserId = value[USER_ID];

        // const browserRefreshToken = sessionStorage.getItem(REFRESH_TOKEN);
        // const browserToken = sessionStorage.getItem(TOKEN);
        // const browserEmail = sessionStorage.getItem(EMAIL);
        // const browserUserId = sessionStorage.getItem(USER_ID);

        this.$state.isLoggedIn = !!(
          (email || browserEmail) &&
          (token || browserToken) &&
          (userId || browserUserId)
        );

        return {
          email: email ?? browserEmail ?? undefined,
          token: token ?? browserToken ?? undefined,
          userId: userId ?? browserUserId ?? undefined,
          refreshToken: refreshToken ?? browserRefreshToken ?? undefined,
          isLoggedIn: !!(
            (email || browserEmail) &&
            (token || browserToken) &&
            (userId || browserUserId)
          ) as boolean,
        };
      }
      this.$state.isLoggedIn = false;
      return {
        email: undefined,
        token: undefined,
        refreshToken: undefined,
        userId: undefined,
        isLoggedIn: false,
      };
    },
    getIsLoggedIn(): boolean {
      return this.$state.isLoggedIn;
    },
  },
});
