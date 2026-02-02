import WeatherDetails from "../components/WeatherDetails.jsx";
import {useParams, useNavigate} from 'react-router-dom';
function CityDetailPage({miasta}){

    const {cityId} = useParams();
    const navigate = useNavigate();
    const miasto = miasta.find(x => x.id == parseInt(cityId));

    if(!miasto){
        return(
            <div className="error-page">
                <h2>Nie znaleziono miasta</h2>
                <button onClick={() => navigate('/')}>Powrót do strony głównej</button>
            </div>
        )
    }
    return(
        <div className="city-detail-page">
            <button onClick={() => navigate('/')} style={{ marginBottom: '2rem' }}>
                ← Powrót do listy
            </button>
            <WeatherDetails miasto={miasto}/>
        </div>
    )

}
export default CityDetailPage;