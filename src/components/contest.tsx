import React, { useState, useEffect } from "react";
import { fetchContest, addNewName } from "../api-client";
import Header from "./header";

const Contest = ({ initialContest, onContestListClick }: { initialContest: any; onContestListClick: () => void }) => {
    const [contest, setContest] = useState(initialContest);
    const [newName, setNewName] = useState("");

    useEffect(() => {
        if (!contest?.contestName && initialContest?.id) {
            fetchContest(initialContest.id).then((data) => {
                setContest(data);
            });
        }
    }, [initialContest?.id, contest?.contestName]);

    if (!contest?.contestName) {
        return <div>Loading...</div>;
    }

    const handleClickContestList = (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        onContestListClick();
    };


    const handleNewNameSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const name = newName.trim();
        if (!name) return;
        const updatedContest = await addNewName(contest.id, name);
        setContest(updatedContest);
        setNewName("");
    };


    return (
        <>
            <Header message={contest.contestName} />
            <div className="contest">
                <div className="panel">
                    <div className="title">Contest Description</div>
                    <div className="body">{contest.description}</div>
                </div>

                <div className="panel">
                    <div className="title">Proposed names</div>
                    {contest.names?.length > 0 ? (
                        <div className="list">
                            {contest.names.map((proposedName: { id: string; name: string }) => (
                                <div key={proposedName.id} className="item">
                                    {proposedName.name}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="body">No proposed names available.</div>
                    )}
                </div>

                <div className="panel">
                    <div className="title">Propose a New Name</div>
                    <div className="body">
                        <form onSubmit={handleNewNameSubmit}>
                            <input type="text" name="newName" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Enter a new name..." />
                            <button type="submit">Submit</button>
                        </form>
                    </div>
                </div>

                <a href="/" className="link" onClick={handleClickContestList}>
                    Contest List
                </a>
            </div>
        </>
    )
};

export default Contest;
