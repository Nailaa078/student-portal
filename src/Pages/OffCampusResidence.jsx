import AddressCart from '../components/AddressCart';
import StudentsData from '../Data/StudentsData.json';

function OffCampusResidence({ user, setUserData }) {
  const residence = StudentsData.offCampusResidence.find(r => r.studentId === user.studentIdNumber);

  const residenceAddress = residence ? {
    country: "Pakistan",
    province: residence.province,
    city: residence.city,
    streetAddress: `${residence.streetAddress}${residence.apartment ? ', ' + residence.apartment : ''}`,
    cityCode: residence.cityCode,
    landlordName: residence.landlord[0]?.name || '',
    landlordContact: residence.landlord[0]?.contact || ''
  } : (user.residenceAddress || {
    country: "Pakistan",
    province: "Punjab",
    city: "Lahore",
    streetAddress: "Sample Residence Street",
    cityCode: "LHR",
    landlordName: "John Doe",
    landlordContact: "0300-1234567"
  });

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