import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({
    message: "Hello from Docker v3 🎉"
  });
});

router.get("/health", (req, res) => {
  res.status(200).json({
    message: "Everything is good here 👀",
    status: "OK"
  });
});

export default router;
