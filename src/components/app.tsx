import ContentList from "./contest-list";
import React, { useEffect } from "react";
import Contest from "./contest";

// Lee el id del contest desde la URL (/contest/:contestId).
const contestIdFromPath = (): string | undefined => {
    const match = window.location.pathname.match(/^\/contest\/([^/]+)/);
    return match ? decodeURIComponent(match[1]) : undefined;
};

const App = ({ initialData }: { initialData: any }) => {

    const [page, setPage] = React.useState(initialData.currentContest ? "contest" : "contestsList");
    const [currentContest, setCurrentContest] = React.useState<any>(initialData.currentContest);

    useEffect(() => {
        window.onpopstate = () => {
            // Usamos la URL (no event.state) porque la primera entrada del historial no tiene state.
            const contestId = contestIdFromPath();
            if (contestId) {
                setPage("contest");
                setCurrentContest({ id: contestId });
            } else {
                setPage("contestsList");
                setCurrentContest(undefined);
            }
        };
    }, []);

    const navigateToContest = (contestId: string) => {
        window.history.pushState({ contestId }, "", `/contest/${contestId}`);
        setPage("contest");
        setCurrentContest({ id: contestId });
    }

    const navigateToContestList = () => {
        window.history.pushState({ }, "", `/`);
        setPage("contestsList");
        setCurrentContest(undefined);
    }

    const pageContent = () => {
        switch (page) {
            case "contestsList":
                return (<ContentList initialContests={initialData.contests} onContestClick={navigateToContest} />);
            case "contest":
                // key: fuerza a montar de nuevo el componente al cambiar de contest.
                return currentContest
                    ? <Contest key={currentContest.id} initialContest={currentContest} onContestListClick={navigateToContestList} />
                    : null;
        }
    }

    return (
        <div className="container">
            {pageContent()}
        </div>
    );
};

export default App;
