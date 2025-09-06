import React, { useState } from 'react';
import { Search, Filter, Calendar, User, Tag } from 'lucide-react';

interface SearchResult {
  id: string;
  title: string;
  content: string;
  author: string;
  lastModified: string;
  tags: string[];
  path: string;
}

const mockResults: SearchResult[] = [
  {
    id: '1',
    title: 'מדריך התקנה',
    content: 'מדריך מפורט להתקנת המערכת... תהליך ההתקנה כולל הורדת הקבצים הנדרשים והגדרת משתני הסביבה...',
    author: 'יוסי כהן',
    lastModified: '2024-01-15',
    tags: ['התקנה', 'מדריך', 'טכני'],
    path: 'מבוא לפרויקט / התקנה ראשונית'
  },
  {
    id: '2',
    title: 'ארכיטקטורה של המערכת',
    content: 'תיאור מפורט של הארכיטקטורה... המערכת בנויה על בסיס מיקרו-שירותים עם תמיכה בקנה מידה גבוה...',
    author: 'שרה לוי',
    lastModified: '2024-01-10',
    tags: ['ארכיטקטורה', 'טכני', 'עיצוב'],
    path: 'תיעוד טכני / ארכיטקטורה'
  },
  {
    id: '3',
    title: 'שאלות נפוצות',
    content: 'מجמוע שאלות נפוצות ותשובות... כיצד לפתור בעיות נפוצות במערכת ואיך לבצע תחזוקה שוטפת...',
    author: 'דן אברהם',
    lastModified: '2024-01-08',
    tags: ['FAQ', 'תמיכה', 'פתרון בעיות'],
    path: 'FAQ ותמיכה'
  }
];

export function SearchModule() {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>(mockResults);
  const [filters, setFilters] = useState({
    author: '',
    dateFrom: '',
    dateTo: '',
    tags: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = () => {
    // Mock search functionality
    const filtered = mockResults.filter(result =>
      result.title.includes(searchQuery) ||
      result.content.includes(searchQuery) ||
      result.tags.some(tag => tag.includes(searchQuery))
    );
    setResults(filtered);
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Search Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-reverse space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="חיפוש דפים, תוכן, תגיות..."
              className="w-full pr-12 pl-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            />
          </div>
          <button
            onClick={handleSearch}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            חפש
          </button>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-3 rounded-lg transition-colors ${
              showFilters ? 'bg-blue-100 text-blue-800' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Filter className="w-5 h-5" />
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">מחבר</label>
                <div className="relative">
                  <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={filters.author}
                    onChange={(e) => setFilters({...filters, author: e.target.value})}
                    placeholder="שם המחבר"
                    className="w-full pr-10 pl-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">מתאריך</label>
                <div className="relative">
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="date"
                    value={filters.dateFrom}
                    onChange={(e) => setFilters({...filters, dateFrom: e.target.value})}
                    className="w-full pr-10 pl-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">עד תאריך</label>
                <div className="relative">
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="date"
                    value={filters.dateTo}
                    onChange={(e) => setFilters({...filters, dateTo: e.target.value})}
                    className="w-full pr-10 pl-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">תגיות</label>
                <div className="relative">
                  <Tag className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={filters.tags}
                    onChange={(e) => setFilters({...filters, tags: e.target.value})}
                    placeholder="תגיות (מופרדות בפסיק)"
                    className="w-full pr-10 pl-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Search Results */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-4">
          <p className="text-gray-600">נמצאו {results.length} תוצאות עבור "{searchQuery}"</p>
        </div>

        <div className="space-y-4">
          {results.map((result) => (
            <div key={result.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-blue-600 hover:text-blue-800 cursor-pointer mb-2">
                    {result.title}
                  </h3>
                  <p className="text-gray-700 mb-3 leading-relaxed">
                    {result.content}
                  </p>
                  
                  <div className="flex items-center space-x-reverse space-x-4 text-sm text-gray-500 mb-3">
                    <span>✍️ {result.author}</span>
                    <span>📅 {new Date(result.lastModified).toLocaleDateString('he-IL')}</span>
                    <span>📂 {result.path}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {result.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}