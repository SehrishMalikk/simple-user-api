import { Router } from "express";

const router = Router();

// Temporary test route
router.post("/register", (req, res) => {
  res.json({
    success: true,
    message: "User registration endpoint hit!",
    receivedData: req.body
  });
});

export default router;
