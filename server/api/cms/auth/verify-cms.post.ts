import bcrypt from "bcrypt";

const saltRounds = 10;

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const runtimeConfig = useRuntimeConfig();

  const pass = runtimeConfig.cmsPassword;

  let res: boolean;
  let hash: string = "";

  if (body?.hash) {
    res = await bcrypt.compare(pass, body?.hash);
  } else {
    hash = await bcrypt.hash(body.password, saltRounds);
    res = await bcrypt.compare(pass, hash);
  }

  if (!res) {
    throw createError({
      statusCode: 401,
      statusMessage: "Wrong password",
    });
  }

  return {
    body: {
      //   ...body,
      message: "success",
      hash,
      //   test1,
      //   test2,
      //   test3,
    },
  };
});
