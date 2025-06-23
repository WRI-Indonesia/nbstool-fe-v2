import { string, number } from "yup";

const requiredName = string().required("Please enter name");
const requiredDescription = string().required("Please enter a description");
const requiredEmail = string()
  .email("Please enter a valid email")
  .required("Please enter email");

const phoneRegExp =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

const requiredPhone = string()
  .matches(phoneRegExp, "Phone number is not valid")
  .required("Please enter phone number");
const matchPhone = string().matches(phoneRegExp, "Phone number is not valid");

const requiredDate = string().required("Please enter date");
const requiredOption = string().required("Please select an option");
const requiredNumber = number()
  .typeError("Please enter a valid number")
  .required("Please enter a number");

export {
  requiredName,
  requiredEmail,
  requiredPhone,
  requiredDate,
  requiredDescription,
  requiredOption,
  requiredNumber,
  matchPhone,
};
