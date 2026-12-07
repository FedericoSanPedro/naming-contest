import { fetchContests } from '../api-client';
import reactDOMServer from 'react-dom/server';
import App from '../components/app';



const serverRender = async () => {
    const contests = await fetchContests();
    const initialMarkup = reactDOMServer.renderToString(
        <App initialData={{ contests }} />
    );

    return { initialMarkup, initialData: { contests } };
}

export default serverRender;