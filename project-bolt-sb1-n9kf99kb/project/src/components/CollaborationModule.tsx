import React, { useState } from 'react';
import { 
  Users, UserPlus, Share2, Mail, Link, Copy, 
  Shield, Eye, Edit, Crown, Settings, 
  Clock, CheckCircle, AlertCircle, X
} from 'lucide-react';

interface Collaborator {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'owner' | 'editor' | 'viewer';
  status: 'active' | 'pending' | 'offline';
  lastSeen: string;
  joinedAt: string;
}

interface ShareLink {
  id: string;
  name: string;
  url: string;
  permissions: 'view' | 'edit';
  expiresAt?: string;
  createdAt: string;
  usageCount: number;
}

const mockCollaborators: Collaborator[] = [
  {
    id: '1',
    name: 'שרה לוי',
    email: 'sarah.levy@company.com',
    avatar: '👩‍💼',
    role: 'owner',
    status: 'active',
    lastSeen: '2024-01-15T10:30:00',
    joinedAt: '2024-01-01T09:00:00'
  },
  {
    id: '2',
    name: 'יוסי כהן',
    email: 'yossi.cohen@company.com',
    avatar: '👨‍💻',
    role: 'editor',
    status: 'active',
    lastSeen: '2024-01-15T10:25:00',
    joinedAt: '2024-01-05T14:30:00'
  },
  {
    id: '3',
    name: 'מיכל רוזן',
    email: 'michal.rosen@company.com',
    avatar: '👩‍🎨',
    role: 'editor',
    status: 'offline',
    lastSeen: '2024-01-14T16:45:00',
    joinedAt: '2024-01-08T11:15:00'
  },
  {
    id: '4',
    name: 'דן אברהם',
    email: 'dan.abraham@company.com',
    avatar: '🧑‍🔬',
    role: 'viewer',
    status: 'pending',
    lastSeen: '',
    joinedAt: '2024-01-15T09:00:00'
  }
];

const mockShareLinks: ShareLink[] = [
  {
    id: '1',
    name: 'קישור לצפייה בלבד',
    url: 'https://wiki.company.com/share/abc123',
    permissions: 'view',
    expiresAt: '2024-02-15T00:00:00',
    createdAt: '2024-01-10T10:00:00',
    usageCount: 15
  },
  {
    id: '2',
    name: 'קישור לעריכה - צוות פיתוח',
    url: 'https://wiki.company.com/share/def456',
    permissions: 'edit',
    createdAt: '2024-01-12T14:30:00',
    usageCount: 8
  }
];

export function CollaborationModule() {
  const [collaborators, setCollaborators] = useState<Collaborator[]>(mockCollaborators);
  const [shareLinks, setShareLinks] = useState<ShareLink[]>(mockShareLinks);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'editor' | 'viewer'>('viewer');
  const [inviteMessage, setInviteMessage] = useState('');

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'owner': return <Crown className="w-4 h-4 text-yellow-600" />;
      case 'editor': return <Edit className="w-4 h-4 text-blue-600" />;
      case 'viewer': return <Eye className="w-4 h-4 text-gray-600" />;
      default: return <Shield className="w-4 h-4 text-gray-400" />;
    }
  };

  const getRoleText = (role: string) => {
    switch (role) {
      case 'owner': return 'בעלים';
      case 'editor': return 'עורך';
      case 'viewer': return 'צופה';
      default: return 'לא מוגדר';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'פעיל';
      case 'pending': return 'ממתין לאישור';
      case 'offline': return 'לא מחובר';
      default: return 'לא ידוע';
    }
  };

  const handleInviteUser = () => {
    if (inviteEmail.trim()) {
      const newCollaborator: Collaborator = {
        id: Date.now().toString(),
        name: inviteEmail.split('@')[0],
        email: inviteEmail,
        avatar: '👤',
        role: inviteRole,
        status: 'pending',
        lastSeen: '',
        joinedAt: new Date().toISOString()
      };
      setCollaborators([...collaborators, newCollaborator]);
      setInviteEmail('');
      setInviteMessage('');
      setShowInviteModal(false);
    }
  };

  const handleCreateShareLink = (permissions: 'view' | 'edit', name: string) => {
    const newLink: ShareLink = {
      id: Date.now().toString(),
      name: name || `קישור ${permissions === 'view' ? 'לצפייה' : 'לעריכה'}`,
      url: `https://wiki.company.com/share/${Math.random().toString(36).substr(2, 9)}`,
      permissions,
      createdAt: new Date().toISOString(),
      usageCount: 0
    };
    setShareLinks([...shareLinks, newLink]);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Show toast notification
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-reverse space-x-3">
            <Users className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">שיתוף ושיתוף פעולה</h2>
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
              {collaborators.length} משתתפים
            </span>
          </div>
          
          <div className="flex items-center space-x-reverse space-x-2">
            <button
              onClick={() => setShowShareModal(true)}
              className="flex items-center space-x-reverse space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>צור קישור שיתוף</span>
            </button>
            <button
              onClick={() => setShowInviteModal(true)}
              className="flex items-center space-x-reverse space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <UserPlus className="w-4 h-4" />
              <span>הזמן משתתפים</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Active Collaborators */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">משתתפים פעילים</h3>
          <div className="space-y-3">
            {collaborators.map((collaborator) => (
              <div key={collaborator.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-reverse space-x-4">
                  <div className="relative">
                    <div className="text-2xl">{collaborator.avatar}</div>
                    <div className={`absolute -bottom-1 -left-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(collaborator.status)}`}></div>
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-reverse space-x-2">
                      <span className="font-medium text-gray-900">{collaborator.name}</span>
                      {getRoleIcon(collaborator.role)}
                      <span className="text-sm text-gray-600">{getRoleText(collaborator.role)}</span>
                    </div>
                    <div className="text-sm text-gray-500">{collaborator.email}</div>
                    <div className="flex items-center space-x-reverse space-x-4 text-xs text-gray-400 mt-1">
                      <span>{getStatusText(collaborator.status)}</span>
                      {collaborator.lastSeen && (
                        <span>נראה לאחרונה: {new Date(collaborator.lastSeen).toLocaleDateString('he-IL')}</span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-reverse space-x-2">
                  {collaborator.role !== 'owner' && (
                    <>
                      <select
                        value={collaborator.role}
                        onChange={(e) => {
                          const newRole = e.target.value as 'editor' | 'viewer';
                          setCollaborators(collaborators.map(c => 
                            c.id === collaborator.id ? { ...c, role: newRole } : c
                          ));
                        }}
                        className="text-sm border border-gray-300 rounded px-2 py-1"
                      >
                        <option value="viewer">צופה</option>
                        <option value="editor">עורך</option>
                      </select>
                      <button
                        onClick={() => {
                          setCollaborators(collaborators.filter(c => c.id !== collaborator.id));
                        }}
                        className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Share Links */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">קישורי שיתוף</h3>
          <div className="space-y-3">
            {shareLinks.map((link) => (
              <div key={link.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-reverse space-x-2 mb-2">
                    <Link className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-gray-900">{link.name}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      link.permissions === 'edit' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {link.permissions === 'edit' ? 'עריכה' : 'צפייה'}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 font-mono bg-white px-2 py-1 rounded border">
                    {link.url}
                  </div>
                  <div className="flex items-center space-x-reverse space-x-4 text-xs text-gray-500 mt-2">
                    <span>נוצר: {new Date(link.createdAt).toLocaleDateString('he-IL')}</span>
                    <span>שימושים: {link.usageCount}</span>
                    {link.expiresAt && (
                      <span>פג תוקף: {new Date(link.expiresAt).toLocaleDateString('he-IL')}</span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-reverse space-x-2">
                  <button
                    onClick={() => copyToClipboard(link.url)}
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    title="העתק קישור"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setShareLinks(shareLinks.filter(l => l.id !== link.id));
                    }}
                    className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors"
                    title="מחק קישור"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Activity */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">פעילות בזמן אמת</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-reverse space-x-3 p-3 bg-blue-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="text-sm">יוסי כהן עורך כעת את הדף "מדריך התקנה"</span>
              <span className="text-xs text-gray-500">לפני 2 דקות</span>
            </div>
            <div className="flex items-center space-x-reverse space-x-3 p-3 bg-green-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm">מיכל רוזן שמרה שינויים בדף "ארכיטקטורה"</span>
              <span className="text-xs text-gray-500">לפני 5 דקות</span>
            </div>
            <div className="flex items-center space-x-reverse space-x-3 p-3 bg-yellow-50 rounded-lg">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
              <span className="text-sm">דן אברהם הוזמן לפרויקט</span>
              <span className="text-xs text-gray-500">לפני 10 דקות</span>
            </div>
          </div>
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg max-w-md w-full mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold">הזמן משתתפים חדשים</h3>
              <button
                onClick={() => setShowInviteModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">כתובת אימייל</label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="user@company.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">הרשאות</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as 'editor' | 'viewer')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="viewer">צופה - יכול לצפות בתוכן בלבד</option>
                  <option value="editor">עורך - יכול לערוך ולשנות תוכן</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">הודעה אישית (אופציונלי)</label>
                <textarea
                  value={inviteMessage}
                  onChange={(e) => setInviteMessage(e.target.value)}
                  placeholder="הוסף הודעה אישית להזמנה..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div className="flex items-center justify-between p-6 border-t border-gray-200">
              <button
                onClick={() => setShowInviteModal(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                ביטול
              </button>
              <button
                onClick={handleInviteUser}
                disabled={!inviteEmail.trim()}
                className="flex items-center space-x-reverse space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>שלח הזמנה</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Link Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg max-w-md w-full mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold">צור קישור שיתוף</h3>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <p className="text-gray-600">
                צור קישור שיתוף שיאפשר לאנשים לגשת לויקי ללא צורך בהזמנה אישית.
              </p>
              
              <div className="grid grid-cols-1 gap-3">
                <button
                  onClick={() => {
                    handleCreateShareLink('view', 'קישור לצפייה בלבד');
                    setShowShareModal(false);
                  }}
                  className="flex items-center space-x-reverse space-x-3 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Eye className="w-5 h-5 text-green-600" />
                  <div className="text-right">
                    <div className="font-medium">קישור לצפייה בלבד</div>
                    <div className="text-sm text-gray-500">משתמשים יוכלו לצפות בתוכן בלבד</div>
                  </div>
                </button>
                
                <button
                  onClick={() => {
                    handleCreateShareLink('edit', 'קישור לעריכה');
                    setShowShareModal(false);
                  }}
                  className="flex items-center space-x-reverse space-x-3 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Edit className="w-5 h-5 text-blue-600" />
                  <div className="text-right">
                    <div className="font-medium">קישור לעריכה</div>
                    <div className="text-sm text-gray-500">משתמשים יוכלו לערוך ולשנות תוכן</div>
                  </div>
                </button>
              </div>
            </div>
            
            <div className="flex items-center justify-end p-6 border-t border-gray-200">
              <button
                onClick={() => setShowShareModal(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                ביטול
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}