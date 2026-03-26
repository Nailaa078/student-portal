import AddressCart from '../components/AddressCart';

function PermanentAddr({ user, setUserData }) {
    if (!user) {
        return <div>User data not available</div>;
    }

    const handleSave = (newAddress) => {
        setUserData({ ...user, permanentAddress: newAddress });
    };

    return (
        <div className="info-card">
            <AddressCart
                type="permanent"
                address={user.permanentAddress}
                onSave={handleSave}
            />
        </div>
    );
}

export default PermanentAddr;