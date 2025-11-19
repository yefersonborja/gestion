import React, { useState, useEffect } from 'react';
import { db } from '../firebase/firebaseConfig';
import { collection, getDocs, query, where } from 'firebase/firestore';

const SearchRepository = () => {
  const [sessions, setSessions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('keyword'); // keyword, tag, expert

  const fetchSessions = async () => {
    let sessionsQuery = collection(db, 'sessions');
    if (searchTerm) {
      if (searchType === 'keyword') {
        // Firestore does not support full-text search natively.
        // This is a simple workaround. For production, use a dedicated search service like Algolia.
        const allSessions = await getDocs(collection(db, 'sessions'));
        const filteredSessions = allSessions.docs
          .map(doc => ({ ...doc.data(), id: doc.id }))
          .filter(session => session.content.toLowerCase().includes(searchTerm.toLowerCase()));
        setSessions(filteredSessions);
        return;
      } else if (searchType === 'tag') {
        sessionsQuery = query(collection(db, 'sessions'), where('tags', 'array-contains', searchTerm));
      } else if (searchType === 'expert') {
        const expertsQuery = query(collection(db, 'experts'), where('name', '==', searchTerm));
        const expertDocs = await getDocs(expertsQuery);
        if (!expertDocs.empty) {
          const expertId = expertDocs.docs[0].id;
          sessionsQuery = query(collection(db, 'sessions'), where('expertId', '==', expertId));
        } else {
          setSessions([]);
          return;
        }
      }
    }

    const sessionDocs = await getDocs(sessionsQuery);
    setSessions(sessionDocs.docs.map(doc => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => {
    fetchSessions();
  }, [searchTerm, searchType]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Search Repository</h1>
      <div className="flex mb-4">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 mr-2 w-full"
        />
        <select
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
          className="border p-2"
        >
          <option value="keyword">Keyword</option>
          <option value="tag">Tag</option>
          <option value="expert">Expert</option>
        </select>
      </div>
      <div>
        {sessions.map(session => (
          <div key={session.id} className="border p-4 mb-4">
            <h2 className="text-xl font-bold">{session.title}</h2>
            <p className="text-gray-600">Expert: {session.expertId}</p>
            <p className="text-gray-600">Date: {session.date}</p>
            <p className="mt-2">{session.content}</p>
            <div className="mt-2">
              {session.tags.map(tag => (
                <span key={tag} className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-sm mr-2">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchRepository;
