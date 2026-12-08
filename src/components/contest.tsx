import React, { useState, useEffect } from "react";
import { fetchContest } from "../api-client";
import Header from "./header";

const Contest = ({ initialContest, onContestListClick }: { initialContest: any; onContestListClick: () => void }) => {
    const [contest, setContest] = useState(initialContest);

    useEffect(() => {
        if (!contest?.contestName && initialContest?.id) {
            fetchContest(initialContest.id).then((data) => {
                setContest(data);
            });
        }
    }, [contest.id, contest.contestName]);

    if (!contest?.contestName) {
        return <div>Loading...</div>;
    }

    const handleClickContestList = (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        onContestListClick();
    };

    return (
        <>
            <Header message={contest.contestName} />
            <div className="contest">
                <div className="title">Contest Description</div>
                <div className="description">{contest.description} </div>
            </div>

            <a href="/" className="link" onClick={handleClickContestList}>
                Contest List
            </a>
        </>
    )
};

export default Contest;
