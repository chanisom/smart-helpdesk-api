שלב 2: הפרדתי את ההפעלה מ-app.js.

- יצרתי את src/server.js והכנסתי אליו את הפעלת Express עם dotenv.
- הפורט נקבע מ-PROCESS_ENV או מברירת המחדל 3000.
- הוספתי start ל-package.json.
- יצרתי .env.example עם PORT=3000.
- שמרתי את .env ואת node_modules מחוץ לגיט.
- App.js ממשיך להכיל את הגדרות ה-Express והשגיאה הגלובלית.