import React, { useState, useRef } from 'react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { 
  Save, Eye, MoreHorizontal, FileText, Copy, Scissors, Clipboard, Settings
} from 'lucide-react';

export function ContentEditor() {
  const [content, setContent] = useState(`<h1 style="text-align: right;">סקירה כללית של הפרויקט</h1>

<h2 style="text-align: right;">מטרות הפרויקט</h2>

<p style="text-align: right;">פרויקט זה נועד ליצור תוסף ויקי מתקדם עבור Azure DevOps עם תמיכה מלאה בעברית וכיוון טקסט מימין לשמאל.</p>

<h3 style="text-align: right;">תכונות עיקריות</h3>

<ul style="text-align: right;">
    <li><strong>תמיכה בעברית</strong>: ממשק משתמש מלא בעברית עם כיוון RTL</li>
    <li><strong>עיצוב מודולרי</strong>: ארכיטקטורה מבוססת מודולים בדומה ל-Confluence</li>
    <li><strong>אינטגרציה עם Azure DevOps</strong>: חיבור חלק עם מערכות הקיימות</li>
    <li><strong>עריכה שיתופית</strong>: אפשרות לעריכה משותפת של דפים</li>
</ul>

<h2 style="text-align: right;">התחלת עבודה</h2>

<p style="text-align: right;">לכדי להתחיל לעבוד עם הויקי, עקבו אחר השלבים הבאים:</p>

<ol style="text-align: right;">
    <li>התחברו למערכת Azure DevOps</li>
    <li>נווטו לפרויקט הרצוי</li>
    <li>לחצו על "Wiki" בתפריט הראשי</li>
    <li>התחילו ליצור ולערוך דפים</li>
</ol>

<h3 style="text-align: right;">דוגמה לקוד</h3>

<pre style="text-align: right;"><code>// דוגמה לקוד JavaScript
function sayHello(name) {
    return \`שלום, \${name}!\`;
}</code></pre>

<blockquote style="text-align: right;">
<p><strong>הערה חשובה</strong>: זכרו לשמור את העבודה שלכם באופן קבוע</p>
</blockquote>

<figure class="table" style="text-align: right;">
    <table>
        <thead>
            <tr>
                <th style="text-align: right;">תכונה</th>
                <th style="text-align: right;">תיאור</th>
                <th style="text-align: right;">סטטוס</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td style="text-align: right;">עריכת טקסט</td>
                <td style="text-align: right;">עורך טקסט מתקדם</td>
                <td style="text-align: right;">✅ פעיל</td>
            </tr>
            <tr>
                <td style="text-align: right;">חיפוש</td>
                <td style="text-align: right;">חיפוש מתקדם בתוכן</td>
                <td style="text-align: right;">✅ פעיל</td>
            </tr>
            <tr>
                <td style="text-align: right;">תגובות</td>
                <td style="text-align: right;">מערכת תגובות</td>
                <td style="text-align: right;">🔄 בפיתוח</td>
            </tr>
        </tbody>
    </table>
</figure>

<hr>

<p style="text-align: right;"><em>מעודכן לאחרונה: ${new Date().toLocaleDateString('he-IL')}</em></p>`);

  const [isPreview, setIsPreview] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const editorRef = useRef(null);

  const editorConfiguration = {
    language: 'he',
    toolbar: {
      items: [
        'heading',
        '|',
        'bold',
        'italic',
        'underline',
        'strikethrough',
        '|',
        'fontSize',
        'fontColor',
        'fontBackgroundColor',
        '|',
        'alignment',
        '|',
        'numberedList',
        'bulletedList',
        '|',
        'outdent',
        'indent',
        '|',
        'todoList',
        'link',
        'blockQuote',
        'insertTable',
        '|',
        'imageUpload',
        'mediaEmbed',
        '|',
        'code',
        'codeBlock',
        '|',
        'horizontalLine',
        'specialCharacters',
        '|',
        'undo',
        'redo',
        '|',
        'sourceEditing'
      ],
      shouldNotGroupWhenFull: true
    },
    heading: {
      options: [
        { model: 'paragraph', title: 'פסקה', class: 'ck-heading_paragraph' },
        { model: 'heading1', view: 'h1', title: 'כותרת 1', class: 'ck-heading_heading1' },
        { model: 'heading2', view: 'h2', title: 'כותרת 2', class: 'ck-heading_heading2' },
        { model: 'heading3', view: 'h3', title: 'כותרת 3', class: 'ck-heading_heading3' },
        { model: 'heading4', view: 'h4', title: 'כותרת 4', class: 'ck-heading_heading4' }
      ]
    },
    fontSize: {
      options: [
        9, 11, 13, 'default', 17, 19, 21, 24, 28, 32, 36
      ]
    },
    fontColor: {
      colors: [
        {
          color: 'hsl(0, 0%, 0%)',
          label: 'שחור'
        },
        {
          color: 'hsl(0, 0%, 30%)',
          label: 'אפור כהה'
        },
        {
          color: 'hsl(0, 0%, 60%)',
          label: 'אפור'
        },
        {
          color: 'hsl(0, 0%, 90%)',
          label: 'אפור בהיר'
        },
        {
          color: 'hsl(0, 0%, 100%)',
          label: 'לבן',
          hasBorder: true
        },
        {
          color: 'hsl(0, 75%, 60%)',
          label: 'אדום'
        },
        {
          color: 'hsl(30, 75%, 60%)',
          label: 'כתום'
        },
        {
          color: 'hsl(60, 75%, 60%)',
          label: 'צהוב'
        },
        {
          color: 'hsl(90, 75%, 60%)',
          label: 'ירוק בהיר'
        },
        {
          color: 'hsl(120, 75%, 60%)',
          label: 'ירוק'
        },
        {
          color: 'hsl(150, 75%, 60%)',
          label: 'אקווה'
        },
        {
          color: 'hsl(180, 75%, 60%)',
          label: 'טורקיז'
        },
        {
          color: 'hsl(210, 75%, 60%)',
          label: 'כחול בהיר'
        },
        {
          color: 'hsl(240, 75%, 60%)',
          label: 'כחול'
        },
        {
          color: 'hsl(270, 75%, 60%)',
          label: 'סגול'
        }
      ]
    },
    alignment: {
      options: ['right', 'left', 'center', 'justify']
    },
    table: {
      contentToolbar: [
        'tableColumn',
        'tableRow',
        'mergeTableCells',
        'tableCellProperties',
        'tableProperties'
      ]
    },
    image: {
      toolbar: [
        'imageTextAlternative',
        'imageStyle:inline',
        'imageStyle:block',
        'imageStyle:side',
        'linkImage'
      ]
    },
    link: {
      decorators: {
        addTargetToExternalLinks: true,
        defaultProtocol: 'https://',
        toggleDownloadable: {
          mode: 'manual',
          label: 'הורדה',
          attributes: {
            download: 'file'
          }
        }
      }
    },
    placeholder: 'התחילו לכתוב את התוכן שלכם כאן...',
    removePlugins: ['Title']
  };

  const handleEditorChange = (event, editor) => {
    const data = editor.getData();
    setContent(data);
    
    // Count words and characters
    const plainText = editor.editing.view.document.getRoot().getChild(0).getChild(0)?.data || '';
    const words = plainText.trim().split(/\s+/).filter(word => word.length > 0);
    setWordCount(words.length);
    setCharCount(plainText.length);
  };

  const handleSave = () => {
    console.log('Saving content:', content);
    // Here you would typically save to your backend
  };

  const copyContent = () => {
    navigator.clipboard.writeText(content);
  };

  const renderPreview = () => {
    return (
      <div 
        className="prose prose-lg max-w-none"
        style={{ direction: 'rtl', textAlign: 'right' }}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Enhanced Editor Toolbar */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-reverse space-x-2">
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setIsPreview(false)}
                className={`px-4 py-2 text-sm rounded-r-lg transition-colors ${
                  !isPreview ? 'bg-blue-100 text-blue-800' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                ✏️ עריכה
              </button>
              <button
                onClick={() => setIsPreview(true)}
                className={`px-4 py-2 text-sm rounded-l-lg transition-colors ${
                  isPreview ? 'bg-blue-100 text-blue-800' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                👁️ תצוגה מקדימה
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-reverse space-x-2">
            <span className="text-sm text-gray-500">שמירה אוטומטית פעילה</span>
            <button 
              onClick={handleSave}
              className="flex items-center space-x-reverse space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>שמור</span>
            </button>
            <button 
              onClick={copyContent}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              title="העתק תוכן"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Actions for Hebrew Content */}
        {!isPreview && (
          <div className="flex items-center space-x-reverse space-x-2 mb-3">
            <span className="text-sm text-gray-600 ml-3">תבניות מהירות:</span>
            <button
              onClick={() => {
                if (editorRef.current) {
                  const editor = editorRef.current.editor;
                  editor.model.change(writer => {
                    const insertPosition = editor.model.document.selection.getFirstPosition();
                    writer.insertText('📝 **הערה**: ', insertPosition);
                  });
                }
              }}
              className="px-3 py-1 text-sm bg-yellow-100 text-yellow-800 rounded hover:bg-yellow-200 transition-colors"
            >
              הערה
            </button>
            <button
              onClick={() => {
                if (editorRef.current) {
                  const editor = editorRef.current.editor;
                  editor.model.change(writer => {
                    const insertPosition = editor.model.document.selection.getFirstPosition();
                    writer.insertText('⚠️ **אזהרה**: ', insertPosition);
                  });
                }
              }}
              className="px-3 py-1 text-sm bg-orange-100 text-orange-800 rounded hover:bg-orange-200 transition-colors"
            >
              אזהרה
            </button>
            <button
              onClick={() => {
                if (editorRef.current) {
                  const editor = editorRef.current.editor;
                  editor.model.change(writer => {
                    const insertPosition = editor.model.document.selection.getFirstPosition();
                    writer.insertText('✅ **טיפ**: ', insertPosition);
                  });
                }
              }}
              className="px-3 py-1 text-sm bg-green-100 text-green-800 rounded hover:bg-green-200 transition-colors"
            >
              טיפ
            </button>
            <button
              onClick={() => {
                if (editorRef.current) {
                  const editor = editorRef.current.editor;
                  editor.model.change(writer => {
                    const insertPosition = editor.model.document.selection.getFirstPosition();
                    writer.insertText('❌ **שגיאה**: ', insertPosition);
                  });
                }
              }}
              className="px-3 py-1 text-sm bg-red-100 text-red-800 rounded hover:bg-red-200 transition-colors"
            >
              שגיאה
            </button>
          </div>
        )}
      </div>

      {/* Editor Content */}
      <div className="flex-1 overflow-hidden">
        {isPreview ? (
          <div className="h-full overflow-y-auto p-6" dir="rtl">
            <div className="max-w-4xl mx-auto">
              {renderPreview()}
            </div>
          </div>
        ) : (
          <div className="h-full p-4" dir="rtl">
            <CKEditor
              ref={editorRef}
              editor={ClassicEditor}
              config={editorConfiguration}
              data={content}
              onChange={handleEditorChange}
              onReady={editor => {
                // Set RTL direction for the editor
                editor.editing.view.change(writer => {
                  writer.setStyle('direction', 'rtl', editor.editing.view.document.getRoot());
                  writer.setStyle('text-align', 'right', editor.editing.view.document.getRoot());
                });
              }}
            />
          </div>
        )}
      </div>

      {/* Enhanced Status Bar */}
      <div className="border-t border-gray-200 px-6 py-3 bg-gray-50">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-reverse space-x-6">
            <span>מילים: {wordCount}</span>
            <span>תווים: {charCount}</span>
            <span>כיוון: RTL</span>
            <span>שפה: עברית</span>
          </div>
          <div className="flex items-center space-x-reverse space-x-4">
            <div className="flex items-center space-x-reverse space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>מחובר - CKEditor 5 פעיל</span>
            </div>
            <span>3 משתמשים פעילים</span>
          </div>
        </div>
      </div>
    </div>
  );
}