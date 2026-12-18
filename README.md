# NQI App — React Native Base (Expo + TypeScript)

Base React Native tham khảo theo kiến trúc của project **BaseReact** (Vite + React + TypeScript), đã được điều chỉnh cho phù hợp với mobile.

## 🎉 Tech stack

- **Expo SDK 58** + **React Native 0.88** + **React 19** + **TypeScript**
- **React Navigation 7** (`native-stack` + `bottom-tabs`), phân luồng Auth/Main theo trạng thái đăng nhập
- **Axios** (`httpService` singleton, tự gắn Bearer token, tự xử lý lỗi `401`)
- **TanStack Query** (queries/mutations hooks)
- **Zustand** (store key-value toàn cục, `useStores.ts`)
- **Formik + Yup** (form & validation, `CustomFieldsFormik`)
- **i18next + react-i18next** (Tiếng Anh / Tiếng Việt, tự lưu ngôn ngữ đã chọn)
- **ThemeProvider** (Light / Dark / System — lưu lựa chọn bằng AsyncStorage)
- **expo-secure-store** (lưu token an toàn), **AsyncStorage** (lưu user, ngôn ngữ, theme)
- **react-native-toast-message** (helper `showSuccess`, `showError`, `showInfo`)
- **react-error-boundary** (Error Boundary toàn app)
- **ESLint (eslint-config-expo) + Prettier**

## 🔁 So sánh với BaseReact (React JS)

| BaseReact (Web) | Project này (React Native) |
| --- | --- |
| `src/main.tsx`, `src/App.tsx` | `index.ts`, `src/App.tsx` |
| `BrowserRouter`, `routes/routes.tsx`, `PrivateRoute` | `routes/RootNavigator.tsx` + `MainTabNavigator.tsx`, đổi stack theo `isLogged` |
| `layouts/DashboardLayout`, `DefaultLayout` | `layouts/MainLayout.tsx` + Bottom Tabs |
| `pages/Login`, `pages/OverviewPage`, `pages/NotFound` | `pages/Login`, `pages/Home`, `pages/Profile`, `pages/NotFound` |
| `providers/AuthenticationProvider` (localStorage) | `providers/AuthenticationProvider` (SecureStore + AsyncStorage) |
| `providers/ThemeProvider` (class `dark` trên `<html>`) | `providers/ThemeProvider` (theme tokens + `useColorScheme`) |
| `providers/SidebarProvider` | Bottom Tabs (không cần sidebar state) |
| `services/httpService.ts` (localStorage) | `services/httpService.ts` (token in-memory + SecureStore) |
| `services/modules/*` | `services/modules/auth/*` (thêm module tương tự) |
| `stores/useStores.ts` (Zustand) | `stores/useStores.ts` (giữ nguyên pattern) |
| `hooks/*` | `hooks/*` (`useDebounce`, `useToggle`, `useFormatCurrency`, `hooks/auth/*`) |
| `helpers/toast.ts` (react-toastify) | `helpers/toast.ts` (react-native-toast-message) |
| `helpers/common.ts`, `timer.ts`, `promiseHandler.ts` | `helpers/common.ts`, `timer.ts`, `storage.ts` |
| `i18n/*` (localStorage) | `i18n/*` (AsyncStorage + `expo-localization`) |
| `tailwind.config.cjs`, `ui/*` (shadcn/ui) | `styles/theme.ts` + `components/ui/*` (theme-aware RN components) |
| `CustomFieldsFormik/*` (web inputs) | `CustomFieldsFormik/FormikField.tsx`, `InputField.tsx` (RN `TextInput`) |

## 📁 Cấu trúc thư mục

```
NQI_APP/
├─ assets/                       # Icon, splash, favicon
├─ index.ts                      # Entry point (registerRootComponent)
├─ app.json                      # Cấu hình Expo (tên app, scheme, plugins...)
├─ .env.example                  # Mẫu biến môi trường
├─ src/
│  ├─ App.tsx                    # Bọc toàn bộ providers + ErrorBoundary + Toast
│  ├─ @types/
│  │  ├─ i18next.d.ts            # Type-safe i18n keys
│  │  └─ resources.ts
│  ├─ consts/
│  │  ├─ apiUrl.ts               # Danh sách endpoint
│  │  ├─ baseUrl.ts              # Tên route/screen
│  │  ├─ cachedKeys.ts           # Key cho Zustand store
│  │  └─ common.ts               # Hằng số dùng chung
│  ├─ components/
│  │  ├─ ui/                     # Button, Input, Card, Text, Icon, Divider, Loading
│  │  ├─ CustomFieldsFormik/     # FormikField, InputField (password toggle)
│  │  ├─ LanguageSwitcher.tsx
│  │  ├─ ThemeSwitcher.tsx
│  │  ├─ Logo.tsx
│  │  ├─ ToastConfig.tsx         # Toast theo theme
│  │  └─ ErrorFallback.tsx
│  ├─ helpers/
│  │  ├─ storage.ts              # SecureStore (token) + AsyncStorage (user/lang)
│  │  ├─ toast.ts                # showSuccess / showError / showInfo
│  │  ├─ common.ts               # formatBytes, localeNumber, getInitials...
│  │  └─ timer.ts                # Debounce timer
│  ├─ hooks/
│  │  ├─ auth/useLogin.ts        # useMutation(AuthService.login)
│  │  ├─ auth/useGetUserInfo.ts  # useQuery(AuthService.getUserInfo)
│  │  ├─ useDebounce.ts
│  │  ├─ useToggle.ts
│  │  └─ useFormatCurrency.ts
│  ├─ i18n/
│  │  ├─ config.ts               # Khởi tạo i18next, initLanguage, changeLanguage
│  │  ├─ en/shared.json
│  │  └─ vn/shared.json
│  ├─ interfaces/
│  │  ├─ common.ts
│  │  └─ user.ts
│  ├─ layouts/
│  │  └─ MainLayout.tsx          # SafeArea + Header + ScrollView
│  ├─ pages/
│  │  ├─ Login/index.tsx         # Formik login form
│  │  ├─ Home/index.tsx          # Demo features + Zustand counter
│  │  ├─ Profile/index.tsx       # Account, theme, language, logout
│  │  └─ NotFound/index.tsx
│  ├─ providers/
│  │  ├─ AuthenticationProvider.tsx
│  │  └─ ThemeProvider.tsx
│  ├─ routes/
│  │  ├─ types.ts                # Param list types
│  │  ├─ RootNavigator.tsx       # Auth/Main stack + NavigationContainer
│  │  └─ MainTabNavigator.tsx    # Bottom tabs: Home, Profile
│  ├─ services/
│  │  ├─ httpService.ts          # Axios singleton + interceptors
│  │  └─ modules/auth/           # AuthService + interfaces
│  ├─ stores/
│  │  └─ useStores.ts            # Zustand key-value store
│  └─ styles/
│     └─ theme.ts                # Color tokens, spacing, radius
```

## ⚙️ Yêu cầu môi trường

- Node.js 20+ (đã test với Node 22)
- npm (hoặc pnpm/yarn)
- Ứng dụng **Expo Go** trên điện thoại (để chạy nhanh) hoặc Android Studio / Xcode (cho development build)

## 🚀 Cài đặt & chạy

```bash
npm install

# Tạo file .env từ file mẫu và cập nhật API URL nếu cần
# (file .env đã được tạo sẵn cho môi trường staging hiện tại)

npm start          # Mở Expo Dev Server (quét QR bằng Expo Go)
npm run android    # Chạy trên Android
npm run ios        # Chạy trên iOS (macOS)
```

> Sau khi đổi `.env`, cần khởi động lại dev server (`npm start`).

## 🔐 Biến môi trường

Chỉ các biến có tiền tố `EXPO_PUBLIC_` mới được nhúng vào bundle:

```env
EXPO_PUBLIC_API_URL=https://partners-staging.shopwithme.info/api/v1
```

Sử dụng trong code: `process.env.EXPO_PUBLIC_API_URL` (xem `src/consts/apiUrl.ts`).

## 📜 Scripts

| Script | Mô tả |
| --- | --- |
| `npm start` | Chạy Expo dev server |
| `npm run android` | Chạy trên Android |
| `npm run ios` | Chạy trên iOS |
| `npm run lint` | Kiểm tra ESLint (`expo lint`) |
| `npm run typecheck` | Kiểm tra TypeScript (`tsc --noEmit`) |
| `npm run format` | Format code trong `src/` bằng Prettier |

## 🧩 Cách mở rộng

### 1. Thêm màn hình mới

1. Tạo `src/pages/NewScreen/index.tsx`:
   ```tsx
   import MainLayout from "@/layouts/MainLayout";

   const NewScreen = () => <MainLayout title="New Screen">{/* content */}</MainLayout>;

   export default NewScreen;
   ```
2. Nếu là màn hình trong tab: thêm vào `MainTabParamList` (`src/routes/types.ts`) và khai báo `<Tab.Screen>` trong `src/routes/MainTabNavigator.tsx`.
3. Nếu là màn hình push từ stack: thêm vào `RootStackParamList` và khai báo `<Stack.Screen>` trong `src/routes/RootNavigator.tsx` (hoặc tạo stack riêng).
4. Thêm tên route vào `src/consts/baseUrl.ts` nếu muốn dùng thống nhất.

### 2. Thêm service gọi API

1. Tạo `src/services/modules/<name>/interface/index.ts`.
2. Tạo `src/services/modules/<name>/index.ts`:
   ```ts
   import httpService from "@/services/httpService";
   import { apiUrl } from "@/consts/apiUrl";

   class ProductService {
     getList() {
       return httpService.get(apiUrl.PRODUCT);
     }
   }

   export default new ProductService();
   ```
3. Khai báo endpoint trong `src/consts/apiUrl.ts`.
4. Tạo hook trong `src/hooks/<name>/useGetProducts.ts` với `useQuery` / `useMutation` (tham khảo `hooks/auth/useLogin.ts`).

Token được gắn tự động qua interceptor; khi gặp `401` với request đã có token, `AuthenticationProvider` sẽ tự đăng xuất và hiển thị toast `auth.sessionExpired`.

### 3. Thêm ngôn ngữ / chuỗi dịch

- Thêm file `src/i18n/<lang>/shared.json`, khai báo vào `resources` trong `src/i18n/config.ts` và `LANG_ENUM`.
- Dùng `const { t } = useTranslation();` và `t("key.path")`. Keys được type-check tự động nhờ `src/@types/i18next.d.ts`.

### 4. Thêm state toàn cục (Zustand)

```tsx
// src/consts/cachedKeys.ts
const cachedKeys = {
  counter: "counter",
  selectedFilter: "selectedFilter",
} as const;
```

```tsx
const save = useSave();
const count = useGet<number>(cachedKeys.counter) ?? 0;
save(cachedKeys.counter, count + 1);
```

### 5. Custom theme / màu sắc

Sửa `lightColors`, `darkColors` trong `src/styles/theme.ts`. Mọi component UI đều đọc màu từ `useTheme().colors` nên tự động cập nhật theo Light/Dark/System.

## 📝 Lưu ý

- **Token** được lưu bằng `expo-secure-store` (không lưu vào AsyncStorage); user, ngôn ngữ, theme lưu bằng AsyncStorage.
- **Response login** đang kỳ vọng dạng `{ data: { access_token, admin } }` giống BaseReact (xem `src/providers/AuthenticationProvider.tsx`). Nếu backend khác cấu trúc, chỉnh lại tại `login()`.
- Dữ liệu mẫu người dùng (`Profile`) gồm `id`, `name`, `username`, `email`, `type?`.
- Project đã cấu hình alias `@/*` → `src/*` trong `tsconfig.json` (Expo Metro hỗ trợ sẵn tsconfig paths).
- Khi thêm thư viện native mới, dùng `npx expo install <package>` để Expo chọn đúng phiên bản tương thích SDK.
