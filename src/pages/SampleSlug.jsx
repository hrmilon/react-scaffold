import { useParams } from 'react-router-dom';

const SampleSlug = () => {
    const { slug } = useParams();
    return (
        <div className="px-100">
            <p>Slug: {slug}</p>
            <p>This is a dynamic route example.</p>
            <p>Just Change the url's /test/{"{What ever you want}"}</p>
        </div>
    );
}

export default SampleSlug;