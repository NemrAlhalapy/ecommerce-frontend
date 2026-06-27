# Maison — Frontend (React)

واجهة React كاملة (متجر + لوحة تحكم أدمن) متصلة بـ [Laravel-ecommerce-Api](https://github.com/NemrAlhalapy/Laravel-ecommerce-Api).

## التشغيل

```bash
npm install
npm run dev
```

سيعمل المشروع على `http://localhost:5173`.

## ⚠️ خطوة ضرورية: ربط الـ API (CORS)

بما إن الباك إند (Laravel على XAMPP) شغال على عنوان مختلف عن الفرونت إند (React على Vite)،
المتصفح سيمنع الطلبات بسبب CORS إلا لو فعّلت الإعداد الصحيح في Laravel.

### 1. تأكد من رابط الـ API في `.env`

افتح ملف `.env` في جذر هذا المشروع وعدّل الرابط ليطابق عنوان مشروعك الفعلي على XAMPP:

```
VITE_API_BASE_URL=http://localhost/Laravel-ecommerce-Api/public/api
```

(عدّل المسار حسب مكان تشغيل مشروعك الفعلي — قد يكون `http://localhost:8000/api` لو تستخدم `php artisan serve`)

### 2. فعّل CORS في Laravel

في ملف `config/cors.php` (أو أنشئه لو غير موجود عبر `php artisan config:publish cors`):

```php
'paths' => ['api/*', 'sanctum/csrf-cookie'],
'allowed_methods' => ['*'],
'allowed_origins' => ['http://localhost:5173'],
'allowed_headers' => ['*'],
'supports_credentials' => true,
```

### 3. أعد تشغيل خادم Laravel بعد التعديل

## البنية

- `src/api/` — عملاء Axios لكل مجموعة endpoints (auth, catalog, cart)
- `src/context/` — حالة المصادقة والسلة (Context API)
- `src/pages/` — صفحات المتجر
- `src/pages/admin/` — صفحات لوحة التحكم (CRUD كامل)
- `src/components/` — مكونات مشتركة (UI أساسي، Navbar، ProductCard...)

## بيانات تجريبية لتسجيل الدخول كأدمن

حسب `AdminUserSeeder` في الباك إند:
- البريد: `admin@store.com`
- كلمة المرور: `Admin@12345`

(تأكد من تشغيل `php artisan db:seed` على الباك إند أولاً)

## ملاحظة

هذا مشروع تجريبي لعرض إمكانيات الواجهة البرمجية — لا يوجد خطوة دفع/شراء فعلية بشكل متعمد.
