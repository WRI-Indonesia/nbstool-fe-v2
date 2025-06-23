import { Control } from "ol/control";
import { Options } from "ol/control/Control";

export class CustomControl extends Control {
  /**
   * @param {Object} [option] Control options.
   */
  constructor(
    option: Options,
    findMyLocationCB: Function,
    zoomInCB: Function,
    zoomOutCB: Function,
    onboardCB: Function,
  ) {
    const options = option || {};

    const myLocationButton = document.createElement("button");

    myLocationButton.className = "rounded-3";

    const locationIcon = document.createElement("span");
    locationIcon.className = "material-symbols-outlined";
    locationIcon.innerText = "my_location";
    myLocationButton.appendChild(locationIcon);

    const zoomInButton = document.createElement("button");
    zoomInButton.innerHTML = "+";
    zoomInButton.id = "custom-zoom-in-button";
    zoomInButton.className = "rounded-top-3 mt-2";

    const zoomOutButton = document.createElement("button");
    zoomOutButton.innerHTML = "-";
    zoomOutButton.id = "custom-zoom-out-button";
    zoomOutButton.className = "rounded-bottom-3 ";

    const onboardingButton = document.createElement("button");
    onboardingButton.id = "custom-onboarding-button";
    onboardingButton.className = "rounded-3 mt-2";

    const questionIcon = document.createElement("span");
    questionIcon.className = "material-symbols-outlined";
    questionIcon.innerText = "question_mark";
    onboardingButton.appendChild(questionIcon);

    const container = document.createElement("div");
    container.className =
      "ol-zoom ol-unselectable ol-control custom-control-container";

    const element = document.createElement("div");
    element.appendChild(myLocationButton);
    container.appendChild(element);
    container.appendChild(zoomInButton);
    container.appendChild(zoomOutButton);
    container.appendChild(onboardingButton);

    super({
      element: container,
      target: options.target,
    });

    myLocationButton.addEventListener(
      "click",
      findMyLocationCB.bind(this),
      false,
    );
    zoomInButton.addEventListener("click", zoomInCB.bind(this), false);
    zoomOutButton.addEventListener("click", zoomOutCB.bind(this), false);
    onboardingButton.addEventListener("click", onboardCB.bind(this), false);
  }
}
