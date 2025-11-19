import React, { useState, useEffect } from 'react';
import { db } from '../firebase/firebaseConfig';
import { collection, getDocs, addDoc } from 'firebase/firestore';

const CaptureKnowledge = () => {
  const [experts, setExperts] = useState([]);
  const [session, setSession] = useState({ title: '', expertId: '', apprentice: '', date: '', content: '', tags: '' });

  useEffect(() => {
    const fetchExperts = async () => {
      const expertsCollection = await getDocs(collection(db, 'experts'));
      setExperts(expertsCollection.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    };
    fetchExperts();
  }, []);

  const handleAddSession = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, 'sessions'), {
      ...session,
      tags: session.tags.split(',').map(tag => tag.trim())
    });
    setSession({ title: '', expertId: '', apprentice: '', date: '', content: '', tags: '' });
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Capture Knowledge</h1>
      <form onSubmit={handleAddSession}>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="title">
            Session Title
          </label>
          <input
            type="text"
            id="title"
            value={session.title}
            onChange={(e) => setSession({ ...session, title: e.target.value })}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="expert">
            Expert
          </label>
          <select
            id="expert"
            value={session.expertId}
            onChange={(e) => setSession({ ...session, expertId: e.target.value })}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          >
            <option value="">Select Expert</option>
            {experts.map(expert => (
              <option key={expert.id} value={expert.id}>{expert.name}</option>
            ))}
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="apprentice">
            Apprentice
          </label>
          <input
            type="text"
            id="apprentice"
            value={session.apprentice}
            onChange={(e) => setSession({ ...session, apprentice: e.target.value })}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="date">
            Date
          </label>
          <input
            type="date"
            id="date"
            value={session.date}
            onChange={(e) => setSession({ ...session, date: e.target.value })}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="content">
            Key Knowledge Captured
          </label>
          <textarea
            id="content"
            value={session.content}
            onChange={(e) => setSession({ ...session, content: e.target.value })}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-32"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="tags">
            Tags (comma separated)
          </label>
          <input
            type="text"
            id="tags"
            value={session.tags}
            onChange={(e) => setSession({ ...session, tags: e.target.value })}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Add Session
        </button>
      </form>
    </div>
  );
};

export default CaptureKnowledge;
