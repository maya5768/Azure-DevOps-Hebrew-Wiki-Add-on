# מבנה הפרויקט - ויקי Azure DevOps

## 📁 סקירה כללית של מבנה הקבצים

```
azure-devops-hebrew-wiki/
├── 📄 README.md                    # תיעוד ראשי
├── 📄 SETUP_INSTRUCTIONS.md        # הוראות התקנה מפורטות
├── 📄 PROJECT_STRUCTURE.md         # המסמך הזה
├── 📄 package.json                 # הגדרות פרויקט ותלויות
├── 📄 package-lock.json            # נעילת גרסאות תלויות
├── 📄 vite.config.ts              # הגדרות Vite
├── 📄 tailwind.config.js          # הגדרות Tailwind CSS
├── 📄 postcss.config.js           # הגדרות PostCSS
├── 📄 tsconfig.json               # הגדרות TypeScript ראשיות
├── 📄 tsconfig.app.json           # הגדרות TypeScript לאפליקציה
├── 📄 tsconfig.node.json          # הגדרות TypeScript לNode.js
├── 📄 eslint.config.js            # הגדרות ESLint
├── 📄 index.html                  # קובץ HTML ראשי
├── 📁 src/                        # קוד המקור
│   ├── 📄 main.tsx                # נקודת כניסה לאפליקציה
│   ├── 📄 App.tsx                 # רכיב ראשי
│   ├── 📄 index.css               # עיצוב גלובלי
│   ├── 📄 vite-env.d.ts          # הגדרות TypeScript לVite
│   ├── 📁 components/             # רכיבי React
│   │   ├── 📄 Header.tsx          # כותרת עליונה
│   │   ├── 📄 TableOfContents.tsx # תוכן עניינים
│   │   ├── 📄 ContentEditor.tsx   # עורך התוכן הראשי
│   │   ├── 📄 SearchModule.tsx    # מודול חיפוש
│   │   ├── 📄 CommentsModule.tsx  # מערכת תגובות
│   │   ├── 📄 AttachmentsModule.tsx # ניהול קבצים מצורפים
│   │   ├── 📄 VersionHistoryModule.tsx # היסטוריית גרסאות
│   │   └── 📄 CollaborationModule.tsx # שיתוף פעולה
│   └── 📁 context/                # ניהול מצב גלובלי
│       └── 📄 WikiContext.tsx     # קונטקסט ראשי
└── 📁 public/                     # קבצים סטטיים (אייקונים וכו')
```

## 🧩 תיאור רכיבים עיקריים

### 📄 App.tsx - הרכיב הראשי
```typescript
// מנהל את המבנה הכללי של האפליקציה
// כולל ניווט בין מודולים ומצב גלובלי
```

**תפקידים:**
- ניהול מצב המודול הפעיל
- מבנה הלייאוט הכללי (RTL)
- ניווט בין מודולים שונים

### 🏗️ רכיבי הממשק (Components)

#### 📄 Header.tsx - כותרת עליונה
- לוגו ושם הפרויקט
- חיפוש גלובלי
- כפתורי פעולה (התראות, הגדרות, משתמש)

#### 📄 TableOfContents.tsx - תוכן עניינים
- ניווט היררכי בעץ הדפים
- תמיכה בפתיחה/סגירה של תיקיות
- breadcrumbs לניווט
- פעולות מהירות (דף חדש, תיקייה חדשה)

#### 📄 ContentEditor.tsx - עורך התוכן
**התכונה המרכזית של הפרויקט!**
- עורך טקסט עשיר עם תמיכה בעברית
- סרגל כלים מקיף לעיצוב
- תצוגה מקדימה בזמן אמת
- תמיכה בMarkdown
- שמירה אוטומטית

#### 📄 SearchModule.tsx - מודול חיפוש
- חיפוש מתקדם בתוכן עברי
- סינונים מתקדמים
- תוצאות מהירות ורלוונטיות

#### 📄 CommentsModule.tsx - מערכת תגובות
- תגובות מקוננות
- לייקים ותגובות
- מנציות (@user)
- התראות

#### 📄 AttachmentsModule.tsx - קבצים מצורפים
- העלאת קבצים בגרירה
- תצוגה מקדימה
- ניהול גרסאות
- בקרת גישה

#### 📄 VersionHistoryModule.tsx - היסטוריית גרסאות
- מעקב אחר שינויים
- השוואת גרסאות
- שחזור לגרסאות קודמות

#### 📄 CollaborationModule.tsx - שיתוף פעולה
- הזמנת משתתפים
- ניהול הרשאות
- קישורי שיתוף
- פעילות בזמן אמת

### 🎯 ניהול מצב (Context)

#### 📄 WikiContext.tsx
```typescript
// מנהל מצב גלובלי של האפליקציה
interface WikiContextType {
  currentPage: string;        // הדף הנוכחי
  sidebarCollapsed: boolean;  // מצב הסיידבר
  theme: 'light' | 'dark';   // ערכת נושא
}
```

## 🎨 קבצי עיצוב וקונפיגורציה

### 📄 index.css - עיצוב גלובלי
- הגדרות RTL בסיסיות
- גופנים תומכי עברית
- סגנונות prose לתוכן
- אנימציות ומעברים
- תמיכה במצב כהה

### 📄 tailwind.config.js - הגדרות Tailwind
```javascript
// הגדרות מותאמות אישית לפרויקט
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // הרחבות מותאמות אישית
    },
  },
  plugins: [],
};
```

### 📄 vite.config.ts - הגדרות Vite
```typescript
// קונפיגורציה לכלי הבנייה
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'], // אופטימיזציה
  },
});
```

## 🔧 קבצי הגדרה טכניים

### 📄 package.json - הגדרות הפרויקט
```json
{
  "name": "vite-react-typescript-starter",
  "scripts": {
    "dev": "vite",           // פיתוח
    "build": "vite build",   // בנייה
    "preview": "vite preview" // תצוגה מקדימה
  },
  "dependencies": {
    "react": "^18.3.1",
    "lucide-react": "^0.344.0",
    // ...
  }
}
```

### 📄 tsconfig.json - הגדרות TypeScript
- הגדרות קומפילציה
- בדיקות טיפוסים
- אופטימיזציות

## 🚀 זרימת העבודה

### 1. טעינת האפליקציה
```
index.html → main.tsx → App.tsx → WikiProvider
```

### 2. רינדור הממשק
```
App.tsx → Header + TableOfContents + ActiveModule
```

### 3. ניהול מצב
```
WikiContext → רכיבים → עדכון מצב → רי-רינדור
```

## 📝 הוספת תכונות חדשות

### יצירת רכיב חדש:
1. צור קובץ חדש ב-`src/components/`
2. יצא את הרכיב כ-default export
3. הוסף import ב-`App.tsx`
4. הוסף לניווט המודולים

### הוספת סגנונות:
1. השתמש בכיתות Tailwind
2. הוסף סגנונות מותאמים אישית ב-`index.css`
3. שמור על תמיכה ב-RTL

### הוספת מצב גלובלי:
1. עדכן את `WikiContext.tsx`
2. הוסף את המצב החדש לממשק
3. עדכן את הפרובייד

## 🔍 דיבוג ופתרון בעיות

### כלים מומלצים:
- React Developer Tools
- Redux DevTools (אם נוסף)
- VS Code Debugger

### לוגים חשובים:
- קונסול הדפדפן (F12)
- טרמינל הפיתוח
- Network tab לבקשות

**זהו מבנה מקיף ומאורגן שמאפשר פיתוח יעיל ותחזוקה קלה! 🎯**