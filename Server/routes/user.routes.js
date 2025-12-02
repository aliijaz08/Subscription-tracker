import { Router } from "express";
import { getAllUsers, getUser } from "../controller/user.controller.js";
import authorize from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.get("/", getAllUsers);

userRouter.get("/:id", authorize, getUser);

userRouter.put("/:id", (req, res) => res.send({title: "CREATE all users"}));

userRouter.post("/", (req, res) => res.send({title: "UPDATE user"}));

userRouter.delete("/:id", (req, res) => res.send({title: "DELETE a user"}));

export default userRouter;