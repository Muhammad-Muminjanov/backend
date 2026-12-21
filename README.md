# Back exam

## Ishga tushirish

1. Node.js 22 yoki 24 bilan loyiha papkasini VS Code’da oching.
2. Avvalgi back exam loyihangizdagi .env faylini package.json yoniga ko‘chiring. Yangi ulanish uchun .env.example nusxasini .env deb nomlang. MONGO_URI ga MongoDB manzilini yozing. MONGO_URL ham ishlaydi.
3. JWT_SECRET uchun quyidagi buyruq natijasini .env ga yozing. Bo‘sh qolsa, server qayta ishga tushganda avvalgi tokenlar yaroqsiz bo‘ladi.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
npm install
npm run dev
```

[Swagger](http://localhost:3000/api-docs/) sahifasini oching. PORT o‘zgarsa, havoladagi portni ham o‘zgartiring.

## Swagger bilan ishlash

Har bir bo‘limda POST → Try it out → Execute tugmalarini bosing. Javobdagi data._id ni nusxalang. Namuna IDlari o‘rniga o‘zingiz yaratgan yozuvlarning IDlarini kiriting.

| Tartib | Bo‘lim | Kerakli IDlar |
| --- | --- | --- |
| 1 | Users | Ro‘yxatdan o‘ting. Login uchun o‘sha email va parolni kiriting. |
| 2 | Categories | Asosiy kategoriya uchun parent_id qiymati null. Ichki kategoriya uchun ota kategoriya IDsi. |
| 3 | Brands, Tags, Warehouses, Coupons | Boshqa ID kerak emas. |
| 4 | Addresses | user_id |
| 5 | Products | category_id va ixtiyoriy brand_id |
| 6 | Product Tags | product_id va tag_id |
| 7 | Inventory | product_id va warehouse_id |
| 8 | Cart Items, Reviews | user_id va product_id |
| 9 | Orders | user_id, address_id va ixtiyoriy coupon_id |
| 10 | Payments | order_id |
| 11 | Order Items | order_id va product_id |

GET, PUT va DELETE uchun id maydoniga faqat 24 belgili IDni kiriting. PUT uchun faqat o‘zgartiriladigan maydonni yuborish mumkin. Masalan, mahsulot narxini yangilash uchun `{"price": 250}` yetadi.

Qidiruvda query maydoniga matn yoki ID kiriting. Cart Items, Inventory, Order Items va Product Tags bo‘limlarida ID orqali qidiring. Bog‘langan ma’lumotlar ID bo‘yicha GET javobida ochiladi. Haqiqiy yozuvga tegishli bo‘lmagan ID bilan bog‘langan maydon null qaytishi mumkin.

## Sinov

Lokal MongoDB 27017-portda ishlab turganda `npm test` buyrug‘ini bajaring. Test alohida tasodifiy nomli vaqtinchalik baza yaratadi va tugagach o‘sha bazani o‘chiradi. Test Atlas manzilidan foydalanmaydi. Lokal portni TEST_PORT orqali o‘zgartirish mumkin.

Bu o‘quv loyihasi. Login JWT beradi. CRUD routelariga token yoki rol bo‘yicha ruxsat tekshiruvi qo‘shilmagan. Server lokal kompyuterda ishlaydi. .env faylini boshqalarga yubormang.
