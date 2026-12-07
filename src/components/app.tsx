import ContentList from "./contest-list";
import Header from "./header";


const App = ({ initialData }: { initialData: any }) => {

    return (
        <div className="container">
            <Header message="Naming Contests" />

            <ContentList initialContests={initialData.contests} />
        </div>

    );
};

export default App;