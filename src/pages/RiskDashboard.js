import React, { useState, useEffect } from 'react';
import { db } from '../firebase/firebaseConfig';
import { collection, getDocs, addDoc, doc, updateDoc } from 'firebase/firestore';

const RiskDashboard = () => {
  const [experts, setExperts] = useState([]);
  const [areas, setAreas] = useState([]);
  const [newExpert, setNewExpert] = useState({ name: '', role: '', seniority: '', risk: 'Low' });
  const [newArea, setNewArea] = useState({ name: '', expertId: '' });

  useEffect(() => {
    const fetchExperts = async () => {
      const expertsCollection = await getDocs(collection(db, 'experts'));
      setExperts(expertsCollection.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    };
    const fetchAreas = async () => {
      const areasCollection = await getDocs(collection(db, 'areas'));
      setAreas(areasCollection.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    };
    fetchExperts();
    fetchAreas();
  }, []);

  const handleAddExpert = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, 'experts'), newExpert);
    setNewExpert({ name: '', role: '', seniority: '', risk: 'Low' });
  };

  const handleAddArea = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, 'areas'), newArea);
    setNewArea({ name: '', expertId: '' });
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Risk Identification Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h2 className="text-xl font-semibold mb-2">Experts</h2>
          <form onSubmit={handleAddExpert} className="mb-4">
            <input type="text" placeholder="Name" value={newExpert.name} onChange={(e) => setNewExpert({ ...newExpert, name: e.target.value })} className="border p-2 mr-2" />
            <input type="text" placeholder="Role" value={newExpert.role} onChange={(e) => setNewExpert({ ...newExpert, role: e.target.value })} className="border p-2 mr-2" />
            <input type="text" placeholder="Seniority" value={newExpert.seniority} onChange={(e) => setNewExpert({ ...newExpert, seniority: e.target.value })} className="border p-2 mr-2" />
            <select value={newExpert.risk} onChange={(e) => setNewExpert({ ...newExpert, risk: e.target.value })} className="border p-2 mr-2">
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            <button type="submit" className="bg-blue-500 text-white p-2 rounded">Add Expert</button>
          </form>
          <ul>
            {experts.map(expert => (
              <li key={expert.id} className="border p-2 mb-2">
                <p><strong>{expert.name}</strong> ({expert.role}) - {expert.seniority}</p>
                <p>Risk: {expert.risk}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Critical Knowledge Areas</h2>
          <form onSubmit={handleAddArea} className="mb-4">
            <input type="text" placeholder="Area Name" value={newArea.name} onChange={(e) => setNewArea({ ...newArea, name: e.target.value })} className="border p-2 mr-2" />
            <select value={newArea.expertId} onChange={(e) => setNewArea({ ...newArea, expertId: e.target.value })} className="border p-2 mr-2">
              <option value="">Select Expert</option>
              {experts.map(expert => (
                <option key={expert.id} value={expert.id}>{expert.name}</option>
              ))}
            </select>
            <button type="submit" className="bg-blue-500 text-white p-2 rounded">Add Area</button>
          </form>
          <ul>
            {areas.map(area => (
              <li key={area.id} className="border p-2 mb-2">
                <p><strong>{area.name}</strong> (Expert: {experts.find(expert => expert.id === area.expertId)?.name})</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RiskDashboard;
