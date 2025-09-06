import React, { useState } from 'react';
import { Clock, User, GitBranch, Eye, RotateCcw, Diff } from 'lucide-react';

interface VersionEntry {
  id: string;
  version: string;
  author: string;
  timestamp: string;
  message: string;
  changes: {
    added: number;
    modified: number;
    deleted: number;
  };
  isCurrent?: boolean;
}

const mockVersions: VersionEntry[] = [
  {
    id: '1',
    version: 'v1.4.2',
    author: 'שרה לוי',
    timestamp: '2024-01-15T10:30:00',
    message: 'הוספת מידע על אבטחה ותהליכי גיבוי',
    changes: { added: 15, modified: 3, deleted: 0 },
    isCurrent: true
  },
  {
    id: '2',
    version: 'v1.4.1',
    author: 'יוסי כהן',
    timestamp: '2024-01-14T16:45:00',
    message: 'תיקון שגיאות בקוד ושיפור ביצועים',
    changes: { added: 2, modified: 8, deleted: 1 }
  },
  {
    id: '3',
    version: 'v1.4.0',
    author: 'מיכל רוזן',
    timestamp: '2024-01-14T09:20:00',
    message: 'הוספת תמיכה בממשק RTL ופונקציות חדשות',
    changes: { added: 25, modified: 12, deleted: 3 }
  },
  {
    id: '4',
    version: 'v1.3.5',
    author: 'דן אברהם',
    timestamp: '2024-01-13T14:10:00',
    message: 'עדכון תיעוד ומדריכי משתמש',
    changes: { added: 8, modified: 5, deleted: 0 }
  },
  {
    id: '5',
    version: 'v1.3.4',
    author: 'שרה לוי',
    timestamp: '2024-01-12T11:25:00',
    message: 'תיקון באגים ושיפורי יציבות',
    changes: { added: 1, modified: 15, deleted: 2 }
  }
];

export function VersionHistoryModule() {
  const [versions, setVersions] = useState<VersionEntry[]>(mockVersions);
  const [selectedVersions, setSelectedVersions] = useState<string[]>([]);
  const [showDiff, setShowDiff] = useState(false);

  const handleSelectVersion = (versionId: string) => {
    if (selectedVersions.includes(versionId)) {
      setSelectedVersions(selectedVersions.filter(id => id !== versionId));
    } else if (selectedVersions.length < 2) {
      setSelectedVersions([...selectedVersions, versionId]);
    } else {
      setSelectedVersions([selectedVersions[1], versionId]);
    }
  };

  const handleRevert = (versionId: string) => {
    if (confirm('האם אתה בטוח שברצונך לשחזר לגרסה זו?')) {
      console.log('Reverting to version:', versionId);
    }
  };

  const getChangesSummary = (changes: VersionEntry['changes']) => {
    const total = changes.added + changes.modified + changes.deleted;
    return `${total} שינויים`;
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Version History Header */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-reverse space-x-3">
            <Clock className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">היסטוריית גרסאות</h2>
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
              {versions.length} גרסאות
            </span>
          </div>
          
          <div className="flex items-center space-x-reverse space-x-2">
            {selectedVersions.length === 2 && (
              <button
                onClick={() => setShowDiff(true)}
                className="flex items-center space-x-reverse space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                <Diff className="w-4 h-4" />
                <span>השווה גרסאות</span>
              </button>
            )}
          </div>
        </div>
        
        {selectedVersions.length > 0 && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              נבחרו {selectedVersions.length} גרסאות להשוואה
              {selectedVersions.length === 2 && ' - לחץ "השווה גרסאות" כדי לראות ההבדלים'}
            </p>
          </div>
        )}
      </div>

      {/* Version List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-4">
          {versions.map((version, index) => (
            <div
              key={version.id}
              className={`border rounded-lg p-6 transition-all ${
                selectedVersions.includes(version.id)
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              } ${version.isCurrent ? 'ring-2 ring-green-200 bg-green-50' : ''}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-reverse space-x-4">
                  <input
                    type="checkbox"
                    checked={selectedVersions.includes(version.id)}
                    onChange={() => handleSelectVersion(version.id)}
                    className="mt-1 w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-reverse space-x-3 mb-2">
                      <div className="flex items-center space-x-reverse space-x-2">
                        <GitBranch className="w-5 h-5 text-blue-600" />
                        <span className="font-semibold text-lg text-gray-900">
                          {version.version}
                        </span>
                        {version.isCurrent && (
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                            גרסה נוכחית
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-3 leading-relaxed">
                      {version.message}
                    </p>
                    
                    <div className="flex items-center space-x-reverse space-x-6 text-sm text-gray-500">
                      <div className="flex items-center space-x-reverse space-x-2">
                        <User className="w-4 h-4" />
                        <span>{version.author}</span>
                      </div>
                      <div className="flex items-center space-x-reverse space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>
                          {new Date(version.timestamp).toLocaleDateString('he-IL')} {new Date(version.timestamp).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <div className="flex items-center space-x-reverse space-x-2">
                        <span>{getChangesSummary(version.changes)}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-reverse space-x-4 mt-3">
                      {version.changes.added > 0 && (
                        <span className="text-green-600 text-sm">
                          +{version.changes.added} הוספות
                        </span>
                      )}
                      {version.changes.modified > 0 && (
                        <span className="text-blue-600 text-sm">
                          ~{version.changes.modified} שינויים
                        </span>
                      )}
                      {version.changes.deleted > 0 && (
                        <span className="text-red-600 text-sm">
                          -{version.changes.deleted} מחיקות
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-reverse space-x-2">
                  <button
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    title="תצוגה מקדימה"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  
                  {!version.isCurrent && (
                    <button
                      onClick={() => handleRevert(version.id)}
                      className="p-2 text-gray-500 hover:text-orange-600 hover:bg-orange-50 rounded transition-colors"
                      title="שחזר לגרסה זו"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              
              {/* Connection Line */}
              {index < versions.length - 1 && (
                <div className="flex justify-start mr-6 mt-4">
                  <div className="w-px h-6 bg-gray-300"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Diff Modal */}
      {showDiff && selectedVersions.length === 2 && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold">
                השוואת גרסאות: {versions.find(v => v.id === selectedVersions[0])?.version} ↔ {versions.find(v => v.id === selectedVersions[1])?.version}
              </h3>
              <button
                onClick={() => setShowDiff(false)}
                className="text-gray-500 hover:text-gray-700 text-xl"
              >
                ✕
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[70vh]">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-4 text-red-600">
                    גרסה ישנה: {versions.find(v => v.id === selectedVersions[0])?.version}
                  </h4>
                  <div className="bg-red-50 p-4 rounded border border-red-200">
                    <p className="text-gray-700 leading-relaxed">
                      זהו תוכן הדף בגרסה הישנה. כאן תוצג השוואה מפורטת של התוכן
                      עם הדגשת השינויים שבוצעו בין הגרסאות.
                    </p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-4 text-green-600">
                    גרסה חדשה: {versions.find(v => v.id === selectedVersions[1])?.version}
                  </h4>
                  <div className="bg-green-50 p-4 rounded border border-green-200">
                    <p className="text-gray-700 leading-relaxed">
                      זהו תוכן הדף בגרסה החדשה. כאן תוצג השוואה מפורטת של התוכן
                      עם הדגשת השינויים שבוצעו בין הגרסאות.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}