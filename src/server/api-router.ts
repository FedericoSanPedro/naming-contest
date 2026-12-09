import express from "express";
import cors from 'cors';
import { connectClient } from "./db";

const router = express.Router();
router.use(cors());
router.use(express.json());

const toId = (text: string) => text.trim().toLowerCase().replace(/\s+/g, '-');

router.get("/contests", async (req, res) => {
    const client = await connectClient();
    const contests = await client.collection("contests").find().project({ id: 1, categoryName: 1, contestName: 1, _id: 0 }).toArray();
    res.send({ contests });
});

router.get("/contests/:contestId", async (req, res) => {
    const client = await connectClient();
    const contest = await client.collection("contests").findOne({ id: req.params.contestId });
    res.send({ contest });
});

// Agrega un nombre propuesto a un contest existente.
router.post("/contests/:contestId", async (req, res) => {
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    if (!name) {
        res.status(400).send({ error: "Name is required" });
        return;
    }

    const client = await connectClient();
    const updatedContest = await client.collection("contests").findOneAndUpdate(
        { id: req.params.contestId },
        { $push: { names: { id: toId(name), name, timestamp: new Date() } } as any },
        { returnDocument: "after" },
    );

    if (!updatedContest) {
        res.status(404).send({ error: "Contest not found" });
        return;
    }

    res.send({ updatedContest });
});

// Crea un contest nuevo.
router.post("/contests", async (req, res) => {
    const { contestName, categoryName, description } = req.body ?? {};
    if (typeof contestName !== "string" || !contestName.trim()) {
        res.status(400).send({ error: "Contest name is required" });
        return;
    }

    const client = await connectClient();
    const id = toId(contestName);

    // El id sale del nombre, así que dos contests con el mismo nombre chocarían.
    if (await client.collection("contests").findOne({ id })) {
        res.status(409).send({ error: "A contest with that name already exists" });
        return;
    }

    const doc = await client.collection("contests").insertOne({
        id,
        contestName: contestName.trim(),
        categoryName: typeof categoryName === "string" ? categoryName.trim() : "",
        description: typeof description === "string" ? description.trim() : "",
        names: [],
    });

    const contest = await client.collection("contests").findOne({ _id: doc.insertedId });

    res.send({ contest });
});

export default router;
