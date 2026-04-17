import express, { Response } from "express";
import { prisma } from "../prisma";
import authMiddleware, { AuthRequest } from "../middleware/auth";

const router = express.Router();

router.use(authMiddleware);

router.get("/", async (req: AuthRequest, res: Response) => {
  try {
    const jobs = await prisma.job.findMany({
      where: { userId: req.userId },
    });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

router.post("/", async (req: AuthRequest, res: Response) => {
  const { jobTitle, company } = req.body;

  try {
    const job = await prisma.job.create({
      data: {
        jobTitle,
        company,
        userId: req.userId as number,
      },
    });
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

router.put("/:id", async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { jobTitle, company } = req.body;

  try {
    const job = await prisma.job.update({
      where: { id: Number(id), userId: req.userId },
      data: { jobTitle, company },
    });
    res.json(job);
  } catch (err) {
    res.status(500).json({ error: "Job not found or unauthorized" });
  }
});

// DELETE a job
router.delete("/:id", async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  try {
    await prisma.job.delete({
      where: { id: Number(id), userId: req.userId },
    });
    res.json({ message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ error: "Job not found or unauthorized" });
  }
});

export default router;
