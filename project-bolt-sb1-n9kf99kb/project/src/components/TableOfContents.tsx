import React, { useState } from 'react';
import { ChevronDown, ChevronLeft, FileText, Folder, Plus, FolderPlus } from 'lucide-react';

interface TOCItem {
  id: string;
  title: string;
  type: 'folder' | 'page';
  children?: TOCItem[];
  expanded?: boolean;
}

const mockTOCData: TOCItem[] = [
  {
    id: '1',
    title: 'מבוא לפרויקט',
    type: 'folder',
    expanded: true,
    children: [
      { id: '1-1', title: 'סקירה כללית', type: 'page' },
      { id: '1-2', title: 'דרישות המערכת', type: 'page' },
      { id: '1-3', title: 'התקנה ראשונית', type: 'page' }
    ]
  },
  {
    id: '2',
    title: 'תיעוד טכני',
    type: 'folder',
    expanded: false,
    children: [
      { id: '2-1', title: 'ארכיטקטורה', type: 'page' },
      { id: '2-2', title: 'API Documentation', type: 'page' },
      { id: '2-3', title: 'מסד נתונים', type: 'page' }
    ]
  },
  {
    id: '3',
    title: 'מדריכי משתמש',
    type: 'folder',
    expanded: true,
    children: [
      { id: '3-1', title: 'התחלת עבודה', type: 'page' },
      { id: '3-2', title: 'תכונות מתקדמות', type: 'page' }
    ]
  },
  {
    id: '4',
    title: 'FAQ ותמיכה',
    type: 'page'
  }
];

export function TableOfContents() {
  const [tocItems, setTocItems] = useState<TOCItem[]>(mockTOCData);
  const [selectedItem, setSelectedItem] = useState<string>('1-1');

  const toggleExpanded = (id: string) => {
    const updateItems = (items: TOCItem[]): TOCItem[] => {
      return items.map(item => {
        if (item.id === id) {
          return { ...item, expanded: !item.expanded };
        }
        if (item.children) {
          return { ...item, children: updateItems(item.children) };
        }
        return item;
      });
    };
    setTocItems(updateItems(tocItems));
  };

  const renderTOCItem = (item: TOCItem, level: number = 0) => {
    const isSelected = selectedItem === item.id;
    const hasChildren = item.children && item.children.length > 0;

    return (
      <div key={item.id} className="select-none">
        <div
          className={`flex items-center py-2 px-3 cursor-pointer rounded-md transition-colors ${
            isSelected ? 'bg-blue-100 text-blue-800' : 'hover:bg-gray-100'
          }`}
          style={{ paddingRight: `${12 + level * 20}px` }}
          onClick={() => {
            if (item.type === 'page') {
              setSelectedItem(item.id);
            } else if (hasChildren) {
              toggleExpanded(item.id);
            }
          }}
        >
          <div className="flex items-center flex-1 space-x-reverse space-x-2">
            {hasChildren && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpanded(item.id);
                }}
                className="p-1 hover:bg-gray-200 rounded transition-colors"
              >
                {item.expanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronLeft className="w-4 h-4" />
                )}
              </button>
            )}
            {item.type === 'folder' ? (
              <Folder className="w-4 h-4 text-yellow-600" />
            ) : (
              <FileText className="w-4 h-4 text-blue-600" />
            )}
            <span className="text-sm font-medium truncate">{item.title}</span>
          </div>
        </div>
        
        {hasChildren && item.expanded && (
          <div>
            {item.children!.map(child => renderTOCItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
      {/* TOC Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">תוכן עניינים</h2>
          <button className="p-1 hover:bg-gray-100 rounded">
            <Plus className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Breadcrumbs */}
      <div className="p-3 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center space-x-reverse space-x-2 text-sm text-gray-600">
          <span>מבוא לפרויקט</span>
          <span>/</span>
          <span className="text-blue-600">סקירה כללית</span>
        </div>
      </div>

      {/* TOC Content */}
      <div className="flex-1 overflow-y-auto p-2">
        {tocItems.map(item => renderTOCItem(item))}
      </div>

      {/* Quick Actions */}
      <div className="p-3 border-t border-gray-200 bg-gray-50">
        <div className="grid grid-cols-2 gap-2">
          <button 
            onClick={() => {
              const newPageId = `new-${Date.now()}`;
              const newPage: TOCItem = {
                id: newPageId,
                title: 'דף חדש',
                type: 'page'
              };
              setTocItems([...tocItems, newPage]);
              setSelectedItem(newPageId);
            }}
            className="flex items-center justify-center space-x-reverse space-x-1 p-2 text-xs bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors"
          >
            <FileText className="w-3 h-3" />
            <span>דף חדש</span>
          </button>
          <button 
            onClick={() => {
              const newFolderId = `folder-${Date.now()}`;
              const newFolder: TOCItem = {
                id: newFolderId,
                title: 'תיקייה חדשה',
                type: 'folder',
                expanded: false,
                children: []
              };
              setTocItems([...tocItems, newFolder]);
            }}
            className="flex items-center justify-center space-x-reverse space-x-1 p-2 text-xs bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors"
          >
            <FolderPlus className="w-3 h-3" />
            <span>תיקייה חדשה</span>
          </button>
        </div>
      </div>
    </div>
  );
}