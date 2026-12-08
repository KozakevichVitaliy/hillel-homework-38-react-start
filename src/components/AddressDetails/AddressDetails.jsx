import { useContext } from 'react';
import { UserContext } from '../../contexts/UserContext';
import './AddressDetails.css';

const AddressDetails = () => {
  const { address } = useContext(UserContext);

  return (
    <span className="address-details">
      <span><strong>Street:</strong> {address.street}</span>
      <span><strong>Suite:</strong> {address.suite}</span>
      <span><strong>City:</strong> {address.city}</span>
    </span>
  )
}

export default AddressDetails
