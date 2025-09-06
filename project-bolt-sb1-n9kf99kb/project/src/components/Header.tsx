import React from 'react';
import { Search, Settings, User, Bell } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 h-16 px-6 flex items-center justify-between">
      {/* Right side - Logo and Title (RTL) */}
      <div className="flex items-center space-x-reverse space-x-4">
        <div className="flex items-center space-x-reverse space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">AZ</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">ויקי Azure DevOps</h1>
            <p className="text-xs text-gray-500">פרויקט דוגמה - ויקי מתקדם</p>
          </div>
        </div>
      </div>

      {/* Left side - Actions (RTL) */}
      <div className="flex items-center space-x-reverse space-x-4">
        {/* Global Search */}
        <div className="relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="חיפוש בויקי..."
            className="pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
          />
        </div>

        {/* Action Buttons */}
        <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <Settings className="w-5 h-5" />
        </button>
        <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <User className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}