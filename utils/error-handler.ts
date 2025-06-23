import { CODE_LANGUAGE } from "~/utils/const";

const translationCodeHandler = (id: string) => {
  if (id && !CODE_LANGUAGE.includes(id)) {
    throw new Error(`translationCode must be one of ${CODE_LANGUAGE}`);
  }
};

export { translationCodeHandler };
