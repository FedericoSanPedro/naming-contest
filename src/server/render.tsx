import { Request } from 'express';
import { fetchContest, fetchContestList } from '../api-client';
import reactDOMServer from 'react-dom/server';
import App from '../components/app';

const serverRender = async (req: Request) => {
    const contestId = req.params.contestId as string | undefined;
    const initialData = contestId
        ? { currentContest: await fetchContest(contestId) }
        : { contests: await fetchContestList() };

    const initialMarkup = reactDOMServer.renderToString(
        <App initialData={initialData} />
    );

    return { initialMarkup, initialData };
}

export default serverRender;
