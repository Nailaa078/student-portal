import AddressCart from '../components/AddressCart';
import data from '../Data/StudentsData.json';

function CampusAddress(){
    const campusAddress = data.campusAddress;
    const coordinates = campusAddress.coordinates;

    return (
        <div className="info-card">
            <AddressCart
                type="campus"
                address={campusAddress}
                showMap={true}
                coordinates={coordinates}
            />
        </div>
    );
}

export default CampusAddress;