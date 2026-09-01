const dateToString = (date = new Date()) => {
  // Get the components of the date (year, month, day)
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
  const day = String(date.getDate()).padStart(2, "0");

  // Create the formatted string in "YYYY-MM-DD" format
  return `${year}-${month}-${day}`;
};

function setCookie(name: string, value: string, expDays: number) {
  const d = new Date();
  d.setTime(d.getTime() + expDays * 24 * 60 * 60 * 1000);
  const expires = "expires=" + d.toUTCString();
  document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(cookieName: string) {
  const name = cookieName + "=";
  const decodedCookie = decodeURIComponent(document.cookie);
  const ca = decodedCookie.split(";");
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === " ") {
      c = c.substring(1);
    }
    if (c.indexOf(name) === 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}

function formatThousands(labelValue: number | string) {
  // Nine Zeroes for Billions
  if (Math.abs(Number(labelValue)) >= 1.0e9)
    return (Math.abs(Number(labelValue)) / 1.0e9).toFixed(1) + "B";
  if (Math.abs(Number(labelValue)) >= 1.0e6)
    return (Math.abs(Number(labelValue)) / 1.0e6).toFixed(1) + "M";
  if (Math.abs(Number(labelValue)) >= 1.0e3)
    return (Math.abs(Number(labelValue)) / 1.0e3).toFixed(1) + "K";
  return Math.abs(Number(labelValue)).toFixed(1);
}

const THOUSAND_SEPARATOR = ",";

function numberThousandSeparator(x: string | number | null | undefined) {
  if (!x || x === "") return "";
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, THOUSAND_SEPARATOR);
}

function showModal(idModal: string) {
  // Create the button element
  const button = document.createElement("button");
  button.setAttribute("type", "button");
  button.setAttribute("class", "d-none"); // Add 'd-none' class
  button.setAttribute("data-bs-toggle", "modal");
  button.setAttribute("data-bs-target", `#${idModal}`);

  // Add an event listener to click the button
  button.addEventListener("click", () => {
    // Remove the button from the "__nuxt" container
    const container = document?.getElementById("__nuxt") as HTMLElement;
    container.removeChild(button);
  });

  // Append the button to the "__nuxt" container
  const container = document.getElementById("__nuxt") as HTMLElement;
  container.appendChild(button);

  console.log("buttnon", button);
  // Programmatically trigger a click event on the button
  button.click();
}

function colorsToStyle(colors: string[]) {
  const len = colors.length;

  if (len === 1) {
    return {
      background: `${colors[0]}`,
    };
  }

  const str = colors
    .map((color, index) => `${color} ${(100 / (len - 1)) * index}%`)
    .join(",");

  return {
    background: `linear-gradient(90deg, ${str} )`,
  };
}

function colorsToStyleVertical(colors: string[]) {
  const len = colors.length;

  if (len === 1) {
    return {
      background: `${colors[0]}`,
    };
  }

  const str = colors
    .map((color, index) => `${color} ${(100 / (len - 1)) * index}%`)
    .join(",");

  return {
    background: `linear-gradient(180deg, ${str} )`,
  };
}

export {
  dateToString,
  setCookie,
  getCookie,
  formatThousands,
  numberThousandSeparator,
  showModal,
  colorsToStyle,
  colorsToStyleVertical,
};
