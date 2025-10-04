import express from "express";

import roleRouter from "./role.router.js";
import userRouter from "./user.router.js";
import instituteRouter from "./institute.router.js";

const apiRouter = express.Router();

apiRouter.use("/users", userRouter);
apiRouter.use("/user-roles", roleRouter);
apiRouter.use("/institutes", instituteRouter);

export default apiRouter;
