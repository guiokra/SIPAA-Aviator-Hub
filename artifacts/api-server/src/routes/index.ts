import { Router, type IRouter } from "express";
import healthRouter from "./health";
import fgrRouter from "./fgr";
import relprevRouter from "./relprev";

const router: IRouter = Router();

router.use(healthRouter);
router.use(fgrRouter);
router.use(relprevRouter);

export default router;
