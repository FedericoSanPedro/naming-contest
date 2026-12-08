import React from 'react';

const ContestPreview: React.FC<{ contest: any; onClick: (contestId: string) => void }> = ({ contest, onClick }) => {

    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
        event.preventDefault();
        onClick(contest.id);
    }
    return (
        <div className="contest-preview link" onClick={handleClick} >
            <div className="category">{contest.categoryName}</div>
            <div className="contest">{contest.contestName}</div>
        </div>
    );
}

export default ContestPreview;