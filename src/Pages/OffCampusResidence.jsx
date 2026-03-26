import AddressCart from '../components/AddressCart';

function OffCampusResidence({ user, setUserData }) {
    const residenceAddress = user.residenceAddress || {
        country: "Pakistan",
        province: "Punjab",
        city: "Lahore",
        streetAddress: "Sample Residence Street",
        cityCode: "LHR",
        landlordName: "John Doe",
        landlordContact: "0300-1234567"
    };

    const handleSave = (newAddress) => {
        setUserData({ ...user, residenceAddress: newAddress });
    };

    return (
        <div className="info-card">
            <AddressCart
                type="residence"
                address={residenceAddress}
                onSave={handleSave}
            />
        </div>
    );
}

export default OffCampusResidence;