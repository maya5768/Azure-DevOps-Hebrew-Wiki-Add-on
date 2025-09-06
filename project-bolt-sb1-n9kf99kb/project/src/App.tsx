import React, { useState } from 'react';
import { Header } from './components/Header';
import { TableOfContents } from './components/TableOfContents';
import { ContentEditor } from './components/ContentEditor';
import { SearchModule } from './components/SearchModule';
import { CommentsModule } from './components/CommentsModule';
import { AttachmentsModule } from './components/AttachmentsModule';
import { VersionHistoryModule } from './components/VersionHistoryModule';
import { CollaborationModule } from './components/CollaborationModule';
import { SwaggerModule } from './components/SwaggerModule';
import { WikiProvider } from './context/WikiContext';

function App() {
  const [activeModule, setActiveModule] = useState<string>('editor');

  return (
    <WikiProvider>
      <div className="min-h-screen bg-gray-50" dir="rtl">
        <Header />
        
        <div className="flex h-[calc(100vh-64px)]">
          {/* Table of Contents - Right side for RTL */}
          <TableOfContents />
          
          {/* Main Content Area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Module Navigation */}
            <div className="bg-white border-b border-gray-200">
              <div className="flex space-x-reverse space-x-1 p-2">
                {[
                  { id: 'editor', label: 'עורך תוכן', icon: '✏️' },
                  { id: 'search', label: 'חיפוש', icon: '🔍' },
                  { id: 'comments', label: 'דיונים', icon: '💬' },
                  { id: 'attachments', label: 'קבצים מצורפים', icon: '📎' },
                  { id: 'history', label: 'היסטוריית גרסאות', icon: '📜' },
                  { id: 'collaboration', label: 'שיתוף פעולה', icon: '👥' },
                  { id: 'swagger', label: 'תיעוד API', icon: '📋' }
                ].map((module) => (
                  <button
                    key={module.id}
                    onClick={() => setActiveModule(module.id)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeModule === module.id
                        ? 'bg-blue-100 text-blue-800 border border-blue-200'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <span className="mr-2">{module.icon}</span>
                    {module.label}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Module Content */}
            <div className="flex-1 overflow-hidden">
              {activeModule === 'editor' && <ContentEditor />}
              {activeModule === 'search' && <SearchModule />}
              {activeModule === 'comments' && <CommentsModule />}
              {activeModule === 'attachments' && <AttachmentsModule />}
              {activeModule === 'history' && <VersionHistoryModule />}
              {activeModule === 'collaboration' && <CollaborationModule />}
              {activeModule === 'swagger' && <SwaggerModule />}
            </div>
          </div>
        </div>
      </div>
    </WikiProvider>
  );
}

export default App;