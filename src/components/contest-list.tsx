import ContestPreview from "./contest-preview";
import { useState } from "react";

const ContentList = ({ initialContests }: { initialContests: any[] }) => {
    // Los contests llegan ya cargados desde el servidor (SSR), no hace falta pedirlos de nuevo.
    const [contests] = useState(initialContests);

    return (
        <div className="contest-list">
            {contests.map((contest: any) => (
                <ContestPreview key={contest.id} contest={contest} />
            ))}
        </div>
    );
};

export default ContentList;
