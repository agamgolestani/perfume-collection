# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

1.
PerfumeApp
│
└── PerfumeList
     │
     └── PerfumeCard

PerfumeApp – הקומפוננטה הראשית שמנהלת את מערך הבשמים
PerfumeList – מציגה את רשימת הבשמים
PerfumeCard – מציגה כל בושם בנפרד

2.פונקציית המחיקה נמצאת בקומפוננטה PerfumeApp, כי שם נמצא מערך הבשמים שלנו ושם אנחנו מנהלים אותו בעזרת useState. בחרתי לשים את הפונקציה שם כדי שהיא תוכל למחוק בושם מהמערך ולעדכן את הרשימה. לאחר מכן העברתי אותה לקומפוננטות האחרות באמצעות props.

3.כאשר המשתמש לוחץ על כפתור Delete בקומפוננטת PerfumeCard, מופעל אירוע onClick שקורא לפונקציית המחיקה deletePerfume ומעביר לה את ה-id של הבושם.
הפונקציה נמצאת בקומפוננטה PerfumeApp ומקבלת את ה-id. לאחר מכן היא משתמשת בפונקציה filter כדי ליצור מערך חדש ללא הבושם שנבחר, ומעדכנת את ה-state באמצעות setPerfumes.
React מזהה שה-state השתנה ומציג מחדש את הקומפוננטות. הבושם שנמחק כבר לא נמצא במערך ולכן הוא נעלם מהמסך.
