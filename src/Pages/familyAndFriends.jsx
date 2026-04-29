import React, { useState } from "react";
import { Edit, Trash2 } from 'lucide-react';
import Button from '../components/Button';

function FamilyFriendCard({ person, onEdit, onDelete }) {
  return (
    <div className="family-friend-card">
      <div className="card-actions">
        <Edit size={16} onClick={onEdit} style={{ cursor: 'pointer', marginRight: '5px' }} />
        <Trash2 size={16} onClick={onDelete} style={{ cursor: 'pointer' }} />
      </div>
      <p style={{fontSize: '13px'}}><strong style={{ fontWeight: 'bold', fontSize: '13px' }}>Name:</strong> {person.name}</p>
      <p style={{fontSize: '13px'}}><strong style={{ fontWeight: 'bold', fontSize: '13px' }}>Relation:</strong> {person.relation}</p>
      <p style={{fontSize: '13px'}}><strong style={{ fontWeight: 'bold', fontSize: '13px' }}>Contact:</strong> {person.contact}</p>
      <p style={{fontSize: '13px'}}><strong style={{ fontWeight: 'bold', fontSize: '13px' }}>Email:</strong> {person.email}</p>
      <p style={{fontSize: '13px'}}><strong style={{ fontWeight: 'bold', fontSize: '13px' }}>Address:</strong> {person.address}</p>
    </div>
  );
}

function AddCard({ onClick, showForm, newMember, setNewMember, onAdd, onCancel, isEditing }) {
  if (showForm) {
    return (
      <div className="family-friend-card add-card-form">
        <input placeholder="Name" value={newMember.name}
          onChange={(e) =>
            setNewMember({ ...newMember, name: e.target.value })
          }
        />
        <input placeholder="Relation" value={newMember.relation}
          onChange={(e) =>
            setNewMember({ ...newMember, relation: e.target.value })
          }
        />
        <input placeholder="Contact" value={newMember.contact}
          onChange={(e) =>
            setNewMember({ ...newMember, contact: e.target.value })
          }
        />
        <input placeholder="Email" value={newMember.email}
          onChange={(e) =>
            setNewMember({ ...newMember, email: e.target.value })
          }
        />
        <input placeholder="Address" value={newMember.address}
          onChange={(e) =>
            setNewMember({ ...newMember, address: e.target.value })
          }
        />
        <Button onClick={onAdd}>{isEditing ? 'Update' : 'Add'}</Button>
        <Button onClick={onCancel}>Cancel</Button>
      </div>
    );
  }
  return (
    <div className="family-friend-card add-card" onClick={onClick}>
      <div className="add-symbol">+</div>
    </div>
  );
}

function FamilyAndFriend({ user }) {
  const [family, setFamily] = useState(user.family || []);
  const [friends, setFriends] = useState(user.friends || []);
  const [showAddFamily, setShowAddFamily] = useState(false);
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', relation: '', contact: '', email: '', address: '' });
  const [editingFamilyIndex, setEditingFamilyIndex] = useState(null);
  const [editingFriendIndex, setEditingFriendIndex] = useState(null);

  const handleAddFamily = () => {
    if (newMember.name) {
      if (editingFamilyIndex !== null) {
        const updatedFamily = [...family];
        updatedFamily[editingFamilyIndex] = { ...newMember };
        setFamily(updatedFamily);
        setEditingFamilyIndex(null);
      } else if (family.length < 3) {
        setFamily([...family, { ...newMember }]);
      }
      setNewMember({ name: '', relation: '', contact: '', email: '', address: '' });
      setShowAddFamily(false);
    }
  };

  const handleAddFriend = () => {
    if (newMember.name) {
      if (editingFriendIndex !== null) {
        const updatedFriends = [...friends];
        updatedFriends[editingFriendIndex] = { ...newMember };
        setFriends(updatedFriends);
        setEditingFriendIndex(null);
      } else if (friends.length < 3) {
        setFriends([...friends, { ...newMember }]);
      }
      setNewMember({ name: '', relation: '', contact: '', email: '', address: '' });
      setShowAddFriend(false);
    }
  };

  const handleEditFamily = (index) => {
    setNewMember(family[index]);
    setEditingFamilyIndex(index);
    setShowAddFamily(true);
  };

  const handleDeleteFamily = (index) => {
    setFamily(family.filter((_, i) => i !== index));
  };

  const handleEditFriend = (index) => {
    setNewMember(friends[index]);
    setEditingFriendIndex(index);
    setShowAddFriend(true);
  };

  const handleDeleteFriend = (index) => {
    setFriends(friends.filter((_, i) => i !== index));
  };

  if (!user) {
    return <div>User data not available</div>;
  }

  return (
    <div className="info-card">
      <h2 style={{ padding: '4px', margin: '3px', fontWeight: 'bold', fontSize: '18px' }}>Family & Friends</h2>

      <h3 style={{ marginBottom: '2px', fontWeight: 'bold', fontSize: '16px' }}>Family</h3>
      <div className="cards-container">
        {family.map((member, index) => (
          <FamilyFriendCard key={`family-${index}`} person={member} onEdit={() => handleEditFamily(index)} onDelete={() => handleDeleteFamily(index)} />
        ))}
        {family.length < 3 && (
          <AddCard
            onClick={() => setShowAddFamily(!showAddFamily)}
            showForm={showAddFamily}
            newMember={newMember}
            setNewMember={setNewMember}
            onAdd={handleAddFamily}
            onCancel={() => {
              setShowAddFamily(false);
              setEditingFamilyIndex(null);
              setNewMember({ name: '', relation: '', contact: '', email: '', address: '' });
            }}
            isEditing={editingFamilyIndex !== null}
          />
        )}
      </div>

      <h3 style={{ marginBottom: '2px', fontWeight: 'bold', fontSize: '16px' }}>Friends</h3>
      <div className="cards-container">
        {friends.map((friend, index) => (
          <FamilyFriendCard key={`friend-${index}`}
            person={friend}
            onEdit={() =>
              handleEditFriend(index)}
            onDelete={() =>
              handleDeleteFriend(index)}
          />
        ))}
        {friends.length < 3 && (
          <AddCard
            onClick={() => setShowAddFriend(!showAddFriend)}
            showForm={showAddFriend}
            newMember={newMember}
            setNewMember={setNewMember}
            onAdd={handleAddFriend}
            onCancel={() => {
              setShowAddFriend(false);
              setEditingFriendIndex(null);
              setNewMember({ name: '', relation: '', contact: '', email: '', address: '' });
            }}
            isEditing={editingFriendIndex !== null}
          />
        )}
      </div>
    </div>
  );
}

export default FamilyAndFriend;