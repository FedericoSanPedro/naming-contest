import ContestPreview from "./contest-preview";
import { useEffect, useState } from "react";
import { fetchContestList } from "../api-client";
import Header from "./header";
import AddNewContest from "./add-new-contest";

const ContentList = ({
    initialContests,
    onContestClick,
}: {
    initialContests: any[];
    onContestClick: (contestId: string) => void;
}) => {
    // Los contests llegan desde el servidor (SSR) si la primera página fue la lista.
    const [contests, setContests] = useState(initialContests ?? []);

    useEffect(() => {
        if (!initialContests) {
            fetchContestList().then((contests) => setContests(contests));
        }
    }, [initialContests]);

    if (!contests) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <Header message="Naming Contests" />

            <div className="contest-list">
                {contests.map((contest: any) => (
                    <ContestPreview key={contest.id} contest={contest} onClick={onContestClick} />
                ))}
            </div>

            {/* Al crear un contest, navegamos directamente a su página. */}
            <AddNewContest onSuccess={(contest) => onContestClick(contest.id)} />
        </>
    );
};

export default ContentList;
