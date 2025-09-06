# הוראות התקנה מפורטות - ויקי Azure DevOps

## 🎯 מדריך התקנה שלב אחר שלב

### שלב 1: הכנת הסביבה

#### התקנת Node.js
1. לך לאתר [nodejs.org](https://nodejs.org)
2. הורד את הגרסה המומלצת (LTS)
3. התקן עם ההגדרות הברירת מחדל
4. בדוק התקנה בטרמינל:
   ```bash
   node --version
   npm --version
   ```

#### התקנת Git (אופציונלי אבל מומלץ)
1. לך לאתר [git-scm.com](https://git-scm.com)
2. הורד והתקן
3. בדוק התקנה:
   ```bash
   git --version
   ```

### שלב 2: הגדרת הפרויקט

#### אם קיבלת קובץ ZIP:
1. חלץ את הקבצים לתיקייה חדשה
2. פתח טרמינל/Command Prompt
3. נווט לתיקיית הפרויקט:
   ```bash
   cd path/to/azure-devops-hebrew-wiki
   ```

#### אם יש לך קישור Git:
```bash
git clone [URL של הפרויקט]
cd azure-devops-hebrew-wiki
```

### שלב 3: התקנת תלויות

```bash
# התקן את כל החבילות הנדרשות
npm install

# זה יכול לקחת כמה דקות...
```

### שלב 4: הרצת הפרויקט

```bash
# הרץ את שרת הפיתוח
npm run dev
```

אתה אמור לראות משהו כמו:
```
  VITE v5.4.2  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### שלב 5: פתיחה בדפדפן

1. פתח דפדפן (Chrome, Firefox, Edge)
2. לך לכתובת: `http://localhost:5173`
3. אתה אמור לראות את הויקי!

## 🔧 פתרון בעיות נפוצות

### בעיה: "npm: command not found"
**פתרון:** Node.js לא מותקן או לא בPATH
- התקן מחדש את Node.js
- אתחל את הטרמינל

### בעיה: "Cannot find module"
**פתרון:** תלויות לא מותקנות
```bash
rm -rf node_modules package-lock.json
npm install
```

### בעיה: הפרויקט לא נטען
**פתרון:** בדוק שהפורט פנוי
```bash
# נסה פורט אחר
npm run dev -- --port 3000
```

### בעיה: שגיאות TypeScript
**פתרון:** בדוק שכל הקבצים קיימים
- ודא שכל קבצי ה-.tsx קיימים
- בדוק שאין שגיאות הקלדה בשמות קבצים

## 📝 עריכת הקוד

### עורכי קוד מומלצים:
1. **Visual Studio Code** (מומלץ ביותר)
   - התקן תוספים: ES7+ React/Redux/React-Native snippets
   - Tailwind CSS IntelliSense
   - Hebrew Language Pack

2. **WebStorm** (בתשלום)
3. **Sublime Text**

### הגדרות VS Code מומלצות:
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "emmet.includeLanguages": {
    "javascript": "javascriptreact"
  }
}
```

## 🚀 פקודות שימושיות

```bash
# פיתוח - הרצה עם hot reload
npm run dev

# בנייה לייצור
npm run build

# תצוגה מקדימה של גרסת ייצור
npm run preview

# בדיקת קוד (linting)
npm run lint

# תיקון אוטומטי של שגיאות קוד
npm run lint -- --fix
```

## 🔄 עבודה עם Git

### הגדרה ראשונית:
```bash
git config --global user.name "השם שלך"
git config --global user.email "your.email@gmail.com"
```

### פקודות בסיסיות:
```bash
# בדיקת סטטוס
git status

# הוספת קבצים לcommit
git add .

# יצירת commit
git commit -m "תיאור השינוי"

# העלאה לשרת
git push

# הורדת שינויים מהשרת
git pull
```

## 📁 מבנה קבצים חשובים

```
azure-devops-hebrew-wiki/
├── package.json          # הגדרות הפרויקט ותלויות
├── vite.config.ts        # הגדרות Vite
├── tailwind.config.js    # הגדרות Tailwind CSS
├── tsconfig.json         # הגדרות TypeScript
├── index.html           # קובץ HTML ראשי
├── src/                 # קוד המקור
│   ├── main.tsx         # נקודת כניסה
│   ├── App.tsx          # רכיב ראשי
│   ├── index.css        # עיצוב גלובלי
│   ├── components/      # רכיבי React
│   └── context/         # ניהול מצב
├── public/              # קבצים סטטיים
└── dist/               # קבצים לייצור (נוצר אחרי build)
```

## 🎨 התאמה אישית

### שינוי צבעים:
ערוך את `tailwind.config.js`:
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
        secondary: '#your-color'
      }
    }
  }
}
```

### הוספת גופנים:
ערוך את `index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;700&display=swap');

body {
  font-family: 'Heebo', 'Arial', sans-serif;
}
```

## 📞 קבלת עזרה

אם נתקעת:
1. בדוק את הקונסול בדפדפן (F12)
2. בדוק את הטרמינל לשגיאות
3. נסה לאתחל את השרת (Ctrl+C ואז npm run dev)
4. חפש בגוגל את הודעת השגיאה
5. שאל בקהילות מפתחים ישראליות

**בהצלחה! 🎉**