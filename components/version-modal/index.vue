<script lang="ts">
import axios, { AxiosResponse } from "axios";
import { VersionModalView, WindowWithGrecaptcha } from "./models";
import {
  COOKIES_PERMISSION,
  VERSION_ANNOUNCEMENT_RELEASE,
  VERSION_ANNOUNCEMENT_SEEN,
} from "~/utils/const";
import { getCookie } from "~/utils/helper";

const LAUNCH_DATE = "December 2026";
const CONTACT =
  "mailto:support@nbstool.org?subject=NbS%20Tool%20v3.0%20%E2%80%94%20request%20assistance";

/**
 * Same site key as components/auth/recaptcha.vue, and the same script URL the
 * auth forms append (components/auth/login.vue, components/auth/sing-up.vue).
 * Keeping the URL byte-identical means the browser dedupes it and reCAPTCHA
 * stays in auto-render mode, which is what auth's `.g-recaptcha` div relies on.
 */
const SITE_KEY = "6LdmJNopAAAAAK298iYZnFJhfkHNskGH7to-2CkY";
const RECAPTCHA_SRC = "https://www.google.com/recaptcha/api.js";

/**
 * POST /users/email-notify — { email, details }. `details` is a free-form JSON
 * object, so the reCAPTCHA token travels inside it: the documented schema has
 * no field of its own for it, and the backend can verify it from there.
 */
const NOTIFY_PATH = "/users/email-notify";
const NOTIFY_SOURCE = "v2-version-modal";
const NOTIFY_TOPIC = "v3.0-early-access";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CLOSE_TRANSITION_MS = 260;
const POLL_INTERVAL_MS = 100;
const POLL_MAX_TICKS = 100;

/**
 * CookiesPopup renders a full-viewport `vw-100 vh-100` dim layer at
 * z-index 10000000, so while consent is unanswered it swallows every click
 * aimed at this modal. Wait for the consent decision instead of stacking two
 * dim layers, then open. Capped so an unanswered banner does not leave an
 * interval running for the life of the page; if it lapses, nothing is written
 * to sessionStorage and the announcement simply shows on a later page load.
 */
const CONSENT_POLL_INTERVAL_MS = 250;
const CONSENT_POLL_MAX_TICKS = 480;

/**
 * Fallback gate for browsers where sessionStorage throws (Safari private mode,
 * blocked site data). Module scope in the client bundle lasts exactly one page
 * load, which is the fallback lifetime we want: without it, switching between
 * the `default` and `empty` layouts remounts this component and reopens the
 * modal. Never consulted when storage works.
 */
let shownThisPageLoad = false;

interface IEmailNotifyRes {
  result?: Record<string, unknown>;
  message?: string;
  status_code?: number;
}

export default defineNuxtComponent({
  name: "VersionModal",
  setup() {
    const config = useRuntimeConfig();

    return {
      apiUrl: config.public.apiUrl,
    };
  },
  data() {
    return {
      isShow: false,
      isIn: false,
      view: "news" as VersionModalView,
      email: "",
      emailError: "",
      captchaError: "",
      submitError: "",
      isSubmitting: false,
      widgetId: null as number | null,
      captchaPollTicks: 0,
      captchaPollTimer: null as ReturnType<typeof setInterval> | null,
      consentPollTicks: 0,
      consentPollTimer: null as ReturnType<typeof setInterval> | null,
      closeTimer: null as ReturnType<typeof setTimeout> | null,
      prevBodyOverflow: "",
      launchDate: LAUNCH_DATE,
      contactHref: CONTACT,
    };
  },
  mounted() {
    if (shownThisPageLoad) return;

    try {
      const seen = sessionStorage.getItem(VERSION_ANNOUNCEMENT_SEEN);
      if (seen === VERSION_ANNOUNCEMENT_RELEASE) return;
    } catch {
      // Storage unavailable — fail open and show the announcement.
    }

    if (getCookie(COOKIES_PERMISSION)) {
      this.openOnce();
      return;
    }

    // Consent still pending: hold until the banner is answered.
    this.consentPollTicks = 0;
    this.consentPollTimer = setInterval(() => {
      this.consentPollTicks += 1;

      if (getCookie(COOKIES_PERMISSION)) {
        this.clearConsentPoll();
        this.openOnce();
        return;
      }
      if (this.consentPollTicks >= CONSENT_POLL_MAX_TICKS) {
        this.clearConsentPoll();
      }
    }, CONSENT_POLL_INTERVAL_MS);
  },
  beforeUnmount() {
    // A route change can unmount this mid-modal; without the restore the app is
    // left with body{overflow:hidden} and a dangling keydown listener.
    document.removeEventListener("keydown", this.onKeydown);
    if (this.isShow) document.body.style.overflow = this.prevBodyOverflow;
    this.clearCaptchaPoll();
    this.clearConsentPoll();
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  },
  methods: {
    openOnce() {
      if (shownThisPageLoad) return;
      shownThisPageLoad = true;

      // Written on open rather than on close, so "once per session" still holds
      // if the tab is reloaded while the modal is up.
      try {
        sessionStorage.setItem(
          VERSION_ANNOUNCEMENT_SEEN,
          VERSION_ANNOUNCEMENT_RELEASE,
        );
      } catch {
        // Worst case the modal shows again on a later page load.
      }

      this.open();
    },
    clearConsentPoll() {
      if (!this.consentPollTimer) return;
      clearInterval(this.consentPollTimer);
      this.consentPollTimer = null;
    },
    open() {
      this.prevBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", this.onKeydown);
      this.isShow = true;

      this.$nextTick(() => {
        // Two nested frames: the first commits the overlay's initial opacity-0
        // style, the second flips `.in` so the CSS transitions actually run. A
        // single frame can land in the same tick as the insert and no-op.
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            this.isIn = true;
          });
        });

        const closeBtn = this.$refs.closeBtn as HTMLElement | undefined;
        if (closeBtn) closeBtn.focus({ preventScroll: true });
      });
    },
    close() {
      if (!this.isShow || this.closeTimer) return;

      document.body.style.overflow = this.prevBodyOverflow;
      document.removeEventListener("keydown", this.onKeydown);
      this.isIn = false;
      this.closeTimer = setTimeout(() => {
        this.isShow = false;
        this.closeTimer = null;
      }, CLOSE_TRANSITION_MS);
    },
    onOverlayClick(event: MouseEvent) {
      if (event.target === event.currentTarget) this.close();
    },
    onKeydown(event: KeyboardEvent) {
      if (event.key === "Escape") this.close();
    },
    showView(view: VersionModalView) {
      this.view = view;
      this.submitError = "";

      const body = this.$refs.body as HTMLElement | undefined;
      if (body) body.scrollTop = 0;

      if (view !== "form") return;

      // Lazy: api.js is never fetched unless the user actually opens this view.
      this.ensureRecaptcha();
      this.$nextTick(() => {
        const input = this.$refs.emailInput as HTMLElement | undefined;
        if (input) input.focus({ preventScroll: true });
      });
    },
    ensureRecaptcha() {
      const win = window as WindowWithGrecaptcha & typeof globalThis;

      if (typeof win.grecaptcha?.render === "function") {
        this.renderCaptcha();
        return;
      }
      if (this.captchaPollTimer) return;

      // The auth forms may have appended it already; don't add a second tag.
      if (!document.querySelector(`script[src^="${RECAPTCHA_SRC}"]`)) {
        const script = document.createElement("script");
        script.setAttribute("src", RECAPTCHA_SRC);
        document.head.appendChild(script);
      }

      this.captchaPollTicks = 0;
      this.captchaPollTimer = setInterval(() => {
        this.captchaPollTicks += 1;

        if (typeof win.grecaptcha?.render === "function") {
          this.clearCaptchaPoll();
          this.renderCaptcha();
          return;
        }
        if (this.captchaPollTicks >= POLL_MAX_TICKS) {
          this.clearCaptchaPoll();
          this.captchaError =
            "Could not load the verification widget. Please try again later.";
        }
      }, POLL_INTERVAL_MS);
    },
    renderCaptcha() {
      const win = window as WindowWithGrecaptcha & typeof globalThis;
      const el = this.$refs.captchaEl as HTMLElement | undefined;
      if (!el || !win.grecaptcha) return;

      // Always pass the widget id explicitly: the zero-argument forms of
      // reset()/getResponse() act on the first widget on the page, which would
      // be the auth modal's.
      if (this.widgetId !== null) {
        win.grecaptcha.reset(this.widgetId);
        return;
      }

      // Function references instead of data-callback attributes, so the window
      // globals owned by components/auth/recaptcha.vue are never touched.
      this.widgetId = win.grecaptcha.render(el, {
        sitekey: SITE_KEY,
        callback: this.onCaptchaSuccess,
        "expired-callback": this.onCaptchaExpired,
        "error-callback": this.onCaptchaError,
      });
    },
    onCaptchaSuccess() {
      this.captchaError = "";
    },
    onCaptchaExpired() {
      this.captchaError = "Verification expired. Please confirm again.";
    },
    onCaptchaError() {
      this.captchaError = "Verification failed. Please try again.";
    },
    clearCaptchaPoll() {
      if (!this.captchaPollTimer) return;
      clearInterval(this.captchaPollTimer);
      this.captchaPollTimer = null;
    },
    validate(): boolean {
      const email = this.email.trim();

      if (!email) {
        this.emailError = "Please enter your email address.";
        return false;
      }
      if (!EMAIL_PATTERN.test(email)) {
        this.emailError = "Please enter a valid email address.";
        return false;
      }
      this.emailError = "";

      const win = window as WindowWithGrecaptcha & typeof globalThis;
      const token =
        this.widgetId !== null && win.grecaptcha
          ? win.grecaptcha.getResponse(this.widgetId)
          : "";

      if (!token) {
        this.captchaError = "Please confirm you are not a robot.";
        return false;
      }
      this.captchaError = "";

      return true;
    },
    async onSubmit() {
      if (this.isSubmitting) return;
      if (!this.validate()) return;

      const win = window as WindowWithGrecaptcha & typeof globalThis;
      const recaptchaToken =
        this.widgetId !== null && win.grecaptcha
          ? win.grecaptcha.getResponse(this.widgetId)
          : "";

      this.submitError = "";
      this.isSubmitting = true;

      try {
        const res: AxiosResponse<IEmailNotifyRes> = await axios.post(
          `${this.apiUrl}${NOTIFY_PATH}`,
          {
            email: this.email.trim(),
            details: {
              source: NOTIFY_SOURCE,
              topic: NOTIFY_TOPIC,
              release: VERSION_ANNOUNCEMENT_RELEASE,
              path: this.$route.fullPath,
              locale: this.$i18n.locale,
              recaptchaToken,
            },
          },
        );

        // The endpoint answers 200 with { result: {} }; anything else that still
        // arrives as a 2xx is treated as a failure rather than silently accepted.
        if (res.data?.status_code && res.data.status_code >= 400) {
          throw new Error(res.data.message ?? "Request failed");
        }

        this.showView("done");
      } catch (error) {
        const message =
          axios.isAxiosError<IEmailNotifyRes>(error) &&
          error.response?.data?.message
            ? error.response.data.message
            : "Could not save your email right now. Please try again.";
        this.submitError = message;

        // A v2 token is single-use, so a retry needs a fresh challenge.
        this.resetCaptcha();
      } finally {
        this.isSubmitting = false;
      }
    },
    onEmailInput() {
      this.emailError = "";
      this.submitError = "";
    },
    resetCaptcha() {
      const win = window as WindowWithGrecaptcha & typeof globalThis;
      if (this.widgetId !== null && win.grecaptcha) {
        win.grecaptcha.reset(this.widgetId);
      }
    },
  },
});
</script>

<template>
  <div
    v-if="isShow"
    class="vu-ovl"
    :class="{ in: isIn }"
    @click="onOverlayClick"
  >
    <div class="vu" role="dialog" aria-modal="true" aria-labelledby="vu-title">
      <!-- header: shared across all three views -->
      <div class="vu-hd">
        <button
          ref="closeBtn"
          class="vu-x"
          type="button"
          aria-label="Close announcement"
          @click="close"
        >
          <VersionModalIcon name="close" />
        </button>
        <span class="vu-badge"><i></i>Version update</span>
        <h2 id="vu-title">NbS Tool <em>v3.0</em> is coming</h2>
        <p>
          An interface rebuilt around how you actually work—shaped by your
          feedback and user research, featuring richer contextual data layers
          and deeper analytical tools to take you from general pre-feasibility
          overviews into detailed feasibility documentation.
        </p>
        <div class="vu-hd-row">
          <span class="vu-date">
            <VersionModalIcon name="calendar" />
            Launching <b>{{ launchDate }}</b>
          </span>
          <button class="vu-link" type="button" @click="showView('form')">
            Be the first to know NbS Tool update
            <VersionModalIcon name="arrow" />
          </button>
        </div>
      </div>

      <div ref="body" class="vu-bd">
        <!-- view: news -->
        <div v-show="view === 'news'">
          <section class="vu-sec">
            <h3>What's new — Features</h3>

            <div class="vu-item">
              <div class="vu-ic"><VersionModalIcon name="chart" /></div>
              <div>
                <h4>Data Analyser<span class="vu-tag">Expanded</span></h4>
                <p>
                  Four additions that make the baseline analysis sharper and
                  more location-specific.
                </p>
                <ul>
                  <li>
                    <b>Ecosystem identification</b> — a new aspect that maps
                    which ecosystems are present in your area.
                  </li>
                  <li>
                    <b>Threat Profile</b> — an analysis of the pressures
                    affecting each ecosystem.
                  </li>
                  <li>
                    <b>Country-specific social data</b> — stronger figures
                    across demography, employment, education, economy, health,
                    as well as housing and human settlements.
                  </li>
                  <li>
                    <b>Deeper NbS Pathway design</b> — choose an ecosystem
                    (forest, mangrove, peatland), a pathway (protect, manage,
                    restore), and activities for each ecosystem–pathway
                    combination, then see a projected estimate for your NbS
                    carbon project.
                  </li>
                </ul>
              </div>
            </div>

            <div class="vu-item">
              <div class="vu-ic"><VersionModalIcon name="layers" /></div>
              <div>
                <h4>Monitoring Plan<span class="vu-tag">New</span></h4>
                <p>
                  Select your planned NbS activities and monitoring indicators.
                  NbS Tool generates recommended and additional indicators for
                  you to review before the report is produced.
                </p>
              </div>
            </div>

            <div class="vu-item">
              <div class="vu-ic"><VersionModalIcon name="doc" /></div>
              <div>
                <h4>Feasibility Study<span class="vu-tag">Upgraded</span></h4>
                <p>
                  Previously the Pre-Feasibility Study — now a fuller
                  Feasibility Study document.
                </p>
                <ul>
                  <li>
                    Fill in the socio-economic content the document needs
                    directly in NbS Tool, using a guided form.
                  </li>
                  <li>
                    The document you download is more complete and more robust,
                    with sharper analysis and more up-to-date data.
                  </li>
                </ul>
              </div>
            </div>

            <div class="vu-item">
              <div class="vu-ic"><VersionModalIcon name="shield" /></div>
              <div>
                <h4>My Project<span class="vu-tag">Improved</span></h4>
                <p>
                  Privacy policy is now set at project level, so each project
                  carries its own sharing decision.
                </p>
              </div>
            </div>
          </section>

          <section class="vu-sec">
            <h3>What's new — Interface</h3>
            <p class="vu-lead">
              NbS Tool v2 gave us a lot of feedback on the experience. The WRI
              Indonesia team also ran a user study to understand the flow that
              works best and how different users behave. Version 3.0 brings
              those findings into the interface.
            </p>

            <div class="vu-item">
              <div class="vu-ic"><VersionModalIcon name="map" /></div>
              <div>
                <h4>Clearer area search</h4>
                <p>
                  Searching for an area now returns polygon information based on
                  jurisdiction shapefiles.
                </p>
              </div>
            </div>

            <div class="vu-item">
              <div class="vu-ic"><VersionModalIcon name="panel" /></div>
              <div>
                <h4>A leaner Data Analyser panel</h4>
                <p>
                  Slimmer layout with navigation that is easier to follow and
                  consistent across the tool.
                </p>
              </div>
            </div>

            <div class="vu-item">
              <div class="vu-ic"><VersionModalIcon name="info" /></div>
              <div>
                <h4>Metadata you can actually find</h4>
                <p>
                  Data sources and disclaimers for every analysis are easier to
                  open, with metadata classified and structured.
                </p>
              </div>
            </div>

            <div class="vu-item">
              <div class="vu-ic"><VersionModalIcon name="folder" /></div>
              <div>
                <h4>A more complete My Project</h4>
                <p>
                  The My Project screen carries more information, organised into
                  clearer categories.
                </p>
              </div>
            </div>
          </section>
        </div>

        <!--
          view: form. Rendered with v-show, not v-if: destroying the captcha
          container would invalidate widgetId, and re-rendering into a live
          element throws "reCAPTCHA has already been rendered in this element".
        -->
        <div v-show="view === 'form'">
          <section class="vu-sec">
            <h3>Early access</h3>
            <p class="vu-lead">
              Want to be among the first to try the new version? Share your
              email below for early access!
            </p>

            <label class="vu-fld">
              <span>Email address</span>
              <input
                ref="emailInput"
                v-model="email"
                type="email"
                placeholder="you@organisation.org"
                autocomplete="email"
                :class="{ 'vu-invalid': !!emailError }"
                :aria-invalid="!!emailError"
                :disabled="isSubmitting"
                @input="onEmailInput"
                @keyup.enter="onSubmit"
              />
            </label>
            <p v-if="emailError" class="vu-err" role="alert">
              {{ emailError }}
            </p>

            <div class="vu-cap" :class="{ 'vu-invalid': !!captchaError }">
              <div ref="captchaEl" class="vu-cap-widget"></div>
            </div>
            <p v-if="captchaError" class="vu-err" role="alert">
              {{ captchaError }}
            </p>
            <p v-if="submitError" class="vu-err" role="alert">
              {{ submitError }}
            </p>
          </section>
        </div>

        <!-- view: done -->
        <div v-show="view === 'done'">
          <section class="vu-sec vu-done">
            <div class="vu-done-ic"><VersionModalIcon name="check" /></div>
            <h4>You are on the list</h4>
            <p>
              We will email you when NbS Tool v3.0 goes live in
              {{ launchDate }}. In the meantime you can keep using v2 as usual.
            </p>
          </section>
        </div>
      </div>

      <div class="vu-ft">
        <div v-show="view === 'news'" class="vu-ft-inner">
          <div class="vu-ft-txt">
            <b>Questions about the update?</b>
            <span>
              The NbS Tool team would love to walk you through what changes for
              your projects.
            </span>
          </div>
          <a class="vu-btn vu-solid" :href="contactHref">
            <VersionModalIcon name="mail" />
            Contact the NbS Tool team
          </a>
          <button class="vu-btn vu-ghost" type="button" @click="close">
            Got it
          </button>
        </div>

        <div v-show="view === 'form'" class="vu-ft-inner">
          <div class="vu-ft-txt">
            <b>One email, at launch.</b>
            <span>
              We only use this address for NbS Tool release news — no
              newsletters, no sharing.
            </span>
          </div>
          <button
            class="vu-btn vu-solid"
            type="button"
            :disabled="isSubmitting"
            @click="onSubmit"
          >
            <VersionModalIcon name="mail" />
            {{ isSubmitting ? "Sending…" : "Notify me at launch" }}
          </button>
          <button
            class="vu-btn vu-ghost"
            type="button"
            :disabled="isSubmitting"
            @click="showView('news')"
          >
            Back to what's new
          </button>
        </div>

        <div v-show="view === 'done'" class="vu-ft-inner">
          <div class="vu-ft-txt">
            <b>Need something sooner?</b>
            <span>
              The NbS Tool team can walk you through the update for your
              projects.
            </span>
          </div>
          <a class="vu-btn vu-solid" :href="contactHref">
            <VersionModalIcon name="mail" />
            Contact the NbS Tool team
          </a>
          <button class="vu-btn vu-ghost" type="button" @click="close">
            Got it
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
/**
 * Ported from the .vu-* rules in the v3.0 prototype's js/version-modal.js.
 *
 * Two things differ from that source and must stay:
 *  - `margin` on headings/paragraphs and `letter-spacing` on headings carry
 *    !important, because assets/scss/_font.scss sets `margin: 0 !important` and
 *    `letter-spacing: -0.01em !important` on h1-h6 and p globally.
 *  - min() is interpolated as a string, because Dart Sass owns min()/max() and
 *    throws on the incompatible units.
 */
.vu-ovl,
.vu-ovl * {
  box-sizing: border-box;
}
.vu-ovl {
  position: fixed;
  inset: 0;
  z-index: 9000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(4, 26, 20, 0.62);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  opacity: 0;
  transition: opacity 0.22s ease;
  font-family:
    "Poppins",
    system-ui,
    -apple-system,
    "Segoe UI",
    sans-serif;
}
.vu-ovl.in {
  opacity: 1;
}
.vu {
  position: relative;
  width: #{"min(760px, 100%)"};
  max-height: #{"min(88vh, 860px)"};
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 40px 90px -20px rgba(3, 19, 13, 0.55);
  transform: translateY(14px) scale(0.985);
  transition: transform 0.26s cubic-bezier(0.2, 0.7, 0.3, 1);
}
.vu-ovl.in .vu {
  transform: none;
}

/* header */
.vu-hd {
  position: relative;
  padding: 26px 32px 22px;
  color: #eafaf1;
  background: radial-gradient(
    120% 140% at 12% 0%,
    #0a3a2e 0%,
    #05241c 55%,
    #03130d 100%
  );
}
.vu-hd::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.5;
  background: repeating-linear-gradient(
    115deg,
    rgba(95, 230, 160, 0.07) 0 1px,
    transparent 1px 22px
  );
}
.vu-hd > * {
  position: relative;
}
.vu-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(95, 230, 160, 0.12);
  border: 1px solid rgba(95, 230, 160, 0.34);
  color: #9bf2c4;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}
.vu-badge i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #5fe6a0;
  box-shadow: 0 0 0 0 rgba(95, 230, 160, 0.6);
  animation: vuPulse 2.2s infinite;
}
@keyframes vuPulse {
  70% {
    box-shadow: 0 0 0 9px rgba(95, 230, 160, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(95, 230, 160, 0);
  }
}
.vu-hd h2 {
  margin: 14px 0 0 !important;
  font-family: "PoppinsSemiBold", "Poppins", sans-serif !important;
  font-weight: 700;
  font-size: clamp(26px, 3.4vw, 32px);
  line-height: 1.08;
  letter-spacing: -0.01em !important;
  color: #fff;
}
.vu-hd h2 em {
  font-style: normal;
  color: #5fe6a0;
}
.vu-hd p {
  margin: 10px 0 0 !important;
  max-width: 56ch;
  font-size: 14px;
  line-height: 1.6;
  color: rgba(234, 250, 241, 0.78);
}
.vu-date {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 9px 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(125, 233, 180, 0.22);
  font-size: 13.5px;
  color: #eafaf1;
  white-space: nowrap;
}
.vu-date svg {
  width: 15px;
  height: 15px;
  flex: none;
}
.vu-date b {
  color: #5fe6a0;
  font-weight: 600;
}
.vu-x {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  color: #eafaf1;
  border-radius: 10px;
  cursor: pointer;
  transition:
    background 0.18s,
    transform 0.18s;
}
.vu-x:hover {
  background: rgba(255, 255, 255, 0.16);
  transform: rotate(90deg);
}
.vu-x svg {
  width: 17px;
  height: 17px;
}
.vu-hd-row {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 18px;
}
.vu-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 2px;
  border: 0;
  background: none;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  color: #5fe6a0;
  cursor: pointer;
  border-bottom: 1px solid rgba(95, 230, 160, 0.35);
  transition:
    color 0.18s,
    border-color 0.18s;
}
.vu-link:hover {
  color: #9bf2c4;
  border-color: #9bf2c4;
}
.vu-link svg {
  width: 15px;
  height: 15px;
  flex: none;
  transition: transform 0.2s;
}
.vu-link:hover svg {
  transform: translateX(3px);
}

/* body */
.vu-bd {
  overflow: auto;
  padding: 26px 32px 8px;
  -webkit-overflow-scrolling: touch;
}
.vu-sec + .vu-sec {
  margin-top: 26px;
}
.vu-sec > h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 4px !important;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.11em !important;
  text-transform: uppercase;
  color: #077f68;
}
.vu-sec > h3::after {
  content: "";
  flex: 1;
  height: 1px;
  background: #e5e5e7;
}
.vu-sec > .vu-lead {
  margin: 8px 0 16px !important;
  font-size: 13.5px;
  line-height: 1.65;
  color: #5c656e;
}
.vu-item {
  display: flex;
  gap: 14px;
  padding: 14px 0;
  border-top: 1px solid #f0f1f3;
}
.vu-sec .vu-item:first-of-type {
  border-top: 0;
}
.vu-ic {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: #e9f8f1;
  color: #066653;
}
.vu-ic svg {
  width: 19px;
  height: 19px;
}
.vu-item h4 {
  margin: 0 0 3px !important;
  font-size: 14.5px;
  font-weight: 600;
  line-height: 1.35;
  color: #2d3648;
}
.vu-item p {
  margin: 0 !important;
  font-size: 13px;
  line-height: 1.6;
  color: #5c656e;
}
.vu-item ul {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
}
.vu-item li {
  position: relative;
  padding-left: 16px;
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.6;
  color: #5c656e;
}
.vu-item li::before {
  content: "";
  position: absolute;
  left: 2px;
  top: 8.5px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #9fd4c9;
}
.vu-item li b {
  color: #2d3648;
  font-weight: 600;
}
.vu-tag {
  display: inline-block;
  margin-left: 8px;
  padding: 2px 8px;
  border-radius: 999px;
  background: #e9f8f1;
  color: #066653;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  vertical-align: 2px;
}

/* footer. The flex row lives on .vu-ft-inner so the three per-view rows can be
   swapped without breaking the layout. */
.vu-ft {
  padding: 18px 32px;
  background: #f8f9fb;
  border-top: 1px solid #e5e5e7;
}
.vu-ft-inner {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.vu-ft-txt {
  flex: 1 1 240px;
  min-width: 0;
}
.vu-ft-txt b {
  display: block;
  font-size: 13.5px;
  color: #2d3648;
}
.vu-ft-txt span {
  font-size: 12.5px;
  line-height: 1.55;
  color: #5c656e;
}
.vu-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 18px;
  border-radius: 12px;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  border: 1px solid transparent;
  transition:
    background 0.18s,
    transform 0.18s,
    box-shadow 0.18s;
  white-space: nowrap;
}
.vu-btn svg {
  width: 16px;
  height: 16px;
  flex: none;
}
.vu-solid {
  background: #077f68;
  color: #fff;
}
.vu-solid:hover {
  background: #066653;
  transform: translateY(-1px);
  box-shadow: 0 12px 26px -12px rgba(7, 127, 104, 0.9);
}
.vu-ghost {
  background: #fff;
  color: #2d3648;
  border-color: #e5e5e7;
}
.vu-ghost:hover {
  background: #f5f5f5;
  transform: translateY(-1px);
}

/* subscribe form */
.vu-fld {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 4px;
}
.vu-fld > span {
  font-size: 12.5px;
  font-weight: 600;
  color: #2d3648;
}
.vu-fld input {
  width: 100%;
  padding: 11px 13px;
  border: 1px solid #e5e5e7;
  border-radius: 10px;
  font-family: inherit;
  font-size: 13.5px;
  color: #2d3648;
  background: #fff;
  outline: none;
  transition:
    border-color 0.16s,
    box-shadow 0.16s;
}
.vu-fld input::placeholder {
  color: #a0a4ac;
}
.vu-fld input:focus {
  border-color: #077f68;
  box-shadow: 0 0 0 3px rgba(7, 127, 104, 0.13);
}

/* The panel that used to fake a captcha. reCAPTCHA supplies its own checkbox,
   label text and Privacy/Terms links, so only the surrounding panel remains. */
.vu-cap {
  display: flex;
  align-items: center;
  margin-top: 18px;
  padding: 14px 16px;
  background: #f8f9fb;
  border: 1px solid #e5e5e7;
  border-radius: 12px;
  cursor: default;
}
.vu-cap-widget {
  min-height: 78px;
}

/* validation. Deliberately not Bootstrap's .is-invalid, which is global and
   adds a background glyph plus padding to .form-control. */
.vu-err {
  margin-top: 6px !important;
  font-size: 12px;
  line-height: 1.5;
  color: #c0392b;
}
.vu-fld input.vu-invalid {
  border-color: #c0392b;
  box-shadow: 0 0 0 3px rgba(192, 57, 43, 0.13);
}
.vu-cap.vu-invalid {
  border-color: #c0392b;
}

/* confirmation */
.vu-done {
  text-align: center;
  padding: 26px 0 10px;
}
.vu-done-ic {
  width: 52px;
  height: 52px;
  margin: 0 auto 14px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #e9f8f1;
  color: #077f68;
}
.vu-done-ic svg {
  width: 26px;
  height: 26px;
}
.vu-done h4 {
  margin: 0 0 6px !important;
  font-size: 18px;
  font-weight: 600;
  color: #2d3648;
}
.vu-done p {
  margin: 0 auto !important;
  max-width: 46ch;
  font-size: 13.5px;
  line-height: 1.65;
  color: #5c656e;
}

.vu-btn[disabled] {
  opacity: 0.6;
  cursor: not-allowed;
}
.vu-fld input[disabled] {
  background: #f4f5f7;
  cursor: not-allowed;
}

@media (max-width: 600px) {
  .vu-ovl {
    padding: 0;
    align-items: flex-end;
  }
  .vu {
    max-height: 94vh;
    border-radius: 20px 20px 0 0;
  }
  .vu-hd {
    padding: 26px 20px 22px;
  }
  .vu-bd {
    padding: 22px 20px 4px;
  }
  .vu-ft {
    padding: 16px 20px;
  }
  .vu-ft .vu-btn {
    flex: 1 1 auto;
    justify-content: center;
  }
  /* The v2 checkbox iframe is a fixed 304x78 and overflows a 320px sheet.
     Scale our own wrapper — scoped styles cannot reach the injected iframe.
     transform reserves no height, hence the explicit min-height. */
  .vu-cap-widget {
    transform: scale(0.82);
    transform-origin: 0 50%;
    min-height: 64px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .vu-ovl,
  .vu,
  .vu-badge i {
    transition: none;
    animation: none;
  }
}
</style>
