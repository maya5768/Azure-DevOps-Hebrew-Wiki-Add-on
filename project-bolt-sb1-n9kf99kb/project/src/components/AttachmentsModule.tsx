import React, { useState } from 'react';
import { Upload, File, Image, Download, Trash2, Eye, MoreHorizontal } from 'lucide-react';

interface Attachment {
  id: string;
  name: string;
  type: 'image' | 'document' | 'archive' | 'other';
  size: string;
  uploadedBy: string;
  uploadedAt: string;
  url: string;
  thumbnail?: string;
}

const mockAttachments: Attachment[] = [
  {
    id: '1',
    name: 'architecture-diagram.png',
    type: 'image',
    size: '2.3 MB',
    uploadedBy: 'שרה לוי',
    uploadedAt: '2024-01-15T10:30:00',
    url: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400',
    thumbnail: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '2',
    name: 'installation-guide.pdf',
    type: 'document',
    size: '1.8 MB',
    uploadedBy: 'יוסי כהן',
    uploadedAt: '2024-01-14T16:45:00',
    url: '#'
  },
  {
    id: '3',
    name: 'system-mockups.zip',
    type: 'archive',
    size: '15.2 MB',
    uploadedBy: 'מיכל רוזן',
    uploadedAt: '2024-01-14T09:20:00',
    url: '#'
  },
  {
    id: '4',
    name: 'user-interface-preview.jpg',
    type: 'image',
    size: '1.1 MB',
    uploadedBy: 'דן אברהם',
    uploadedAt: '2024-01-13T14:10:00',
    url: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
    thumbnail: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=200'
  }
];

export function AttachmentsModule() {
  const [attachments, setAttachments] = useState<Attachment[]>(mockAttachments);
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<Attachment | null>(null);

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image':
        return '🖼️';
      case 'document':
        return '📄';
      case 'archive':
        return '📦';
      default:
        return '📎';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'image':
        return 'bg-green-100 text-green-800';
      case 'document':
        return 'bg-blue-100 text-blue-800';
      case 'archive':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    // Handle file drop
    console.log('Files dropped:', e.dataTransfer.files);
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Attachments Header */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-reverse space-x-3">
            <File className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">קבצים מצורפים</h2>
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
              {attachments.length} קבצים
            </span>
          </div>
          
          <div className="flex items-center space-x-reverse space-x-2">
            <label className="flex items-center space-x-reverse space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>העלה קבצים</span>
              <input type="file" multiple className="hidden" />
            </label>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div
        className={`border-2 border-dashed m-6 rounded-lg p-8 text-center transition-colors ${
          dragOver
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          גרור קבצים לכאן או לחץ להעלאה
        </h3>
        <p className="text-gray-500">
          תומך בכל סוגי הקבצים. גודל מקסימלי: 100MB לקובץ
        </p>
      </div>

      {/* Attachments Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        {attachments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {attachments.map((attachment) => (
              <div
                key={attachment.id}
                className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                {/* File Preview */}
                <div className="aspect-video bg-gray-100 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
                  {attachment.thumbnail ? (
                    <img
                      src={attachment.thumbnail}
                      alt={attachment.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-4xl">
                      {getFileIcon(attachment.type)}
                    </div>
                  )}
                </div>

                {/* File Info */}
                <div className="space-y-2">
                  <h3 className="font-medium text-gray-900 truncate" title={attachment.name}>
                    {attachment.name}
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-1 rounded-full text-xs ${getTypeColor(attachment.type)}`}>
                      {attachment.type === 'image' && 'תמונה'}
                      {attachment.type === 'document' && 'מסמך'}
                      {attachment.type === 'archive' && 'ארכיון'}
                      {attachment.type === 'other' && 'אחר'}
                    </span>
                    <span className="text-sm text-gray-500">{attachment.size}</span>
                  </div>
                  
                  <div className="text-xs text-gray-500">
                    <div>הועלה על ידי {attachment.uploadedBy}</div>
                    <div>{new Date(attachment.uploadedAt).toLocaleDateString('he-IL')}</div>
                  </div>
                </div>

                {/* File Actions */}
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-200">
                  <div className="flex items-center space-x-reverse space-x-1">
                    <button
                      onClick={() => setSelectedFile(attachment)}
                      className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                      title="תצוגה מקדימה"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                      title="הורדה"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                      title="מחיקה"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-gray-600 rounded transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <File className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">אין קבצים מצורפים</h3>
            <p className="text-gray-500">העלה קבצים כדי להתחיל</p>
          </div>
        )}
      </div>

      {/* File Preview Modal */}
      {selectedFile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold">{selectedFile.name}</h3>
              <button
                onClick={() => setSelectedFile(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="p-4">
              {selectedFile.type === 'image' ? (
                <img
                  src={selectedFile.url}
                  alt={selectedFile.name}
                  className="max-w-full max-h-[60vh] object-contain mx-auto"
                />
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">
                    {getFileIcon(selectedFile.type)}
                  </div>
                  <p className="text-gray-600">תצוגה מקדימה לא זמינה לסוג קובץ זה</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}