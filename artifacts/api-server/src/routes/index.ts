import { Router, type IRouter } from "express";
import healthRouter from "./health";
import fgrRouter from "./fgr";

const router: IRouter = Router();

router.use(healthRouter);
router.use(fgrRouter);

export default router;
