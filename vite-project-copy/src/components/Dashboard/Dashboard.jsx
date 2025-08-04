import React, { useEffect, useState } from 'react';
import api from '../../api/api';
import CreateGroupCard from '../Group/CreateGroupCard';
import GroupCard from './GroupCard';

export default function Dashboard() {
  const [groups, setGroups] = useState([]);
  const [showCreate, setShowCreate] = useState(false);

  const fetchGroups = async () => {
    const res = await api.get('/dashboard');
    setGroups(res.data);
  };

  useEffect(() => { fetchGroups(); }, []);

  const handleCreated = () => {
    setShowCreate(false);
    fetchGroups();
  };

  return (
    <div>
      <h2>Your Groups</h2>
      <button onClick={() => setShowCreate(true)}>Create New Group</button>
      {showCreate && <CreateGroupCard onCreated={handleCreated} onClose={() => setShowCreate(false)} />}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
        {groups.map(group => <GroupCard key={group.id} group={group} />)}
      </div>
    </div>
  );
}