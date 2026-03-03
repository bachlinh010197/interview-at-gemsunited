# 📋 Câu Hỏi & Trả Lời Phỏng Vấn — Middle Front-End Developer (TypeScript) tại Gems United

> Tài liệu này bao phủ toàn bộ yêu cầu từ JD, kèm ví dụ code thực tế từ project `gems-united-storefront`.

---

## MỤC LỤC

1. [JavaScript / TypeScript](#1-javascript--typescript)
2. [React.js](#2-reactjs)
3. [Next.js](#3-nextjs)
4. [Shopify — Liquid & Storefront API](#4-shopify--liquid--storefront-api)
5. [Headless Shopify (Hydrogen, Remix, Next.js)](#5-headless-shopify)
6. [E-commerce Flow & SEO](#6-e-commerce-flow--seo)
7. [Tracking & Analytics (GA, Facebook Pixel, TikTok Pixel)](#7-tracking--analytics)
8. [HTML5, CSS3 & Responsive Design](#8-html5-css3--responsive-design)
9. [Testing (Jest, Vitest, Playwright)](#9-testing)
10. [Performance Optimization](#10-performance-optimization)
11. [Câu hỏi tình huống & Behavioral](#11-câu-hỏi-tình-huống--behavioral)

---

## 1. JavaScript / TypeScript

### Q1.1: `type` và `interface` khác nhau thế nào? Khi nào dùng cái nào?

**Trả lời:**

| Tiêu chí | `interface` | `type` |
|----------|-------------|--------|
| Extends | `extends` keyword | `&` (intersection) |
| Declaration merging | ✅ Có (cùng tên sẽ tự merge) | ❌ Không |
| Union / Intersection | ❌ Không hỗ trợ union | ✅ `type A = B \| C` |
| Computed properties | ❌ | ✅ `type Keys = 'a' \| 'b'` |
| Dùng cho | Object shapes, class contracts | Union types, mapped types, utility types |

**Quy tắc thực tế:**
- Dùng `interface` cho **object shapes** (props, API response) — vì có declaration merging, dễ extend.
- Dùng `type` cho **union types**, **mapped types**, hoặc khi cần kết hợp phức tạp.

```typescript
// interface — dùng cho object shape
interface Product {
  id: string;
  handle: string;
  title: string;
  variants: ProductVariant[];
}

// type — dùng cho union
type ButtonVariant = 'primary' | 'secondary' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';
```

> Ví dụ trong project: `lib/shopify/types.ts` dùng `interface` cho `Product`, `Cart`, `CartLineItem`. Còn `components/ui/Button.tsx` dùng `type` cho `ButtonVariant`.

---

### Q1.2: Generics trong TypeScript là gì? Cho ví dụ thực tế?

**Trả lời:**

Generics cho phép viết code **type-safe** mà vẫn **linh hoạt**, không cần hardcode kiểu dữ liệu.

```typescript
// Ví dụ thực tế từ project — Shopify API client
async function storefrontFetch<TData, TVars = Record<string, unknown>>(
  query: string,
  variables?: TVars,
  options?: FetchOptions
): Promise<TData> {
  // ...fetch logic
  const json: StorefrontResponse<TData> = await response.json();
  return json.data;
}

// Khi gọi — TypeScript tự infer kiểu trả về
const data = await storefrontFetch<GetProductsData, GetProductsVars>(
  GET_PRODUCTS_QUERY,
  { first: 12 }
);
// data.products.nodes — TypeScript biết đây là Product[]
```

**Lợi ích:**
- **Type-safe**: compiler kiểm tra kiểu ở compile time
- **Reusable**: 1 function dùng cho nhiều kiểu data
- **IntelliSense**: IDE gợi ý chính xác

---

### Q1.3: `any` vs `unknown` vs `never` — khác nhau gì?

**Trả lời:**

| Type | Mô tả | Gán vào | Gán từ |
|------|--------|---------|--------|
| `any` | Tắt type checking — **tránh dùng** | Mọi type | Mọi type |
| `unknown` | Type-safe version của `any` — **phải narrow trước khi dùng** | Mọi type gán vào được | Phải type check trước |
| `never` | Không bao giờ xảy ra — dùng cho **exhaustive check** | Không gán được | Không gán được |

```typescript
// unknown — phải type-narrow trước khi dùng
function processInput(input: unknown) {
  if (typeof input === 'string') {
    return input.toUpperCase(); // OK — đã narrow
  }
  if (typeof input === 'number') {
    return input * 2; // OK
  }
}

// never — exhaustive check
type Status = 'active' | 'inactive' | 'pending';

function handleStatus(status: Status) {
  switch (status) {
    case 'active': return 'Đang hoạt động';
    case 'inactive': return 'Ngừng hoạt động';
    case 'pending': return 'Chờ duyệt';
    default:
      const _exhaustive: never = status;
      // Nếu thêm status mới mà quên xử lý → compile error
      return _exhaustive;
  }
}
```

---

### Q1.4: Utility types phổ biến nào bạn hay dùng?

**Trả lời:**

```typescript
// Partial<T> — tất cả props thành optional
type UpdateProduct = Partial<Product>;
// { id?: string; title?: string; ... }

// Pick<T, K> — chọn 1 số props
type ProductPreview = Pick<Product, 'id' | 'title' | 'handle'>;

// Omit<T, K> — bỏ 1 số props
type CreateProduct = Omit<Product, 'id' | 'createdAt'>;

// Record<K, V> — tạo object type
const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-primary-600 text-white',
  secondary: 'bg-gray-900 text-white',
  outline: 'border border-gray-300',
};

// ReturnType<T> — lấy return type của function
type CartResult = ReturnType<typeof createCart>;
// → Promise<Cart>

// Required<T> — tất cả props thành required
type FullConfig = Required<Partial<Config>>;
```

---

### Q1.5: Closure là gì? Event Loop hoạt động thế nào?

**Trả lời:**

**Closure** là khi một function "nhớ" được biến từ scope bên ngoài, ngay cả khi scope đó đã kết thúc:

```javascript
function createCounter() {
  let count = 0; // biến private
  return {
    increment: () => ++count,
    getCount: () => count,
  };
}
const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
// count không access trực tiếp được — encapsulation
```

**Event Loop:**

```
┌──────────────────────────┐
│      Call Stack           │ ← Thực thi synchronous code
├──────────────────────────┤
│      Microtask Queue     │ ← Promise.then, queueMicrotask (ưu tiên cao)
├──────────────────────────┤
│      Macrotask Queue     │ ← setTimeout, setInterval, I/O
└──────────────────────────┘

Thứ tự: Call Stack → Microtask Queue (hết) → 1 Macrotask → Microtask Queue (hết) → lặp lại
```

```javascript
console.log('1');                    // Call Stack
setTimeout(() => console.log('2'), 0); // Macrotask Queue
Promise.resolve().then(() => console.log('3')); // Microtask Queue
console.log('4');                    // Call Stack

// Output: 1, 4, 3, 2
```

---

### Q1.6: Optional chaining (`?.`) và Nullish coalescing (`??`) khác gì `&&` và `||`?

**Trả lời:**

```typescript
// Optional chaining — trả undefined nếu null/undefined, không throw error
const altText = product.featuredImage?.altText;
// Thay vì: product.featuredImage && product.featuredImage.altText

// Nullish coalescing — chỉ fallback khi null/undefined (KHÔNG phải falsy)
const title = product.seo.title ?? product.title;
// Khác || : '' ?? 'default' → ''  (giữ chuỗi rỗng)
//           '' || 'default' → 'default'  (coi '' là falsy)

// Thực tế trong project:
const compareAtPrice = raw.compareAtPrice ?? null;
// 0 ?? null → 0 (giữ giá 0)
// 0 || null → null (SAI — mất giá trị 0)
```

---

## 2. React.js

### Q2.1: Virtual DOM hoạt động thế nào? Reconciliation là gì?

**Trả lời:**

**Virtual DOM** là bản sao nhẹ (JavaScript object) của Real DOM. Khi state thay đổi:

1. React tạo **Virtual DOM mới**
2. **Diffing** — so sánh Virtual DOM mới vs cũ (Reconciliation)
3. Tính ra **minimal changes** cần áp dụng
4. **Batch update** lên Real DOM — chỉ thay đổi phần khác biệt

**Reconciliation algorithm:**
- So sánh theo **cùng level** (không so sánh cross-level)
- Nếu **element type khác** → unmount cây cũ, mount cây mới
- Nếu **element type giống** → update attributes, recurse children
- **`key` prop** giúp React xác định phần tử nào di chuyển/thêm/xóa trong list

```tsx
// key giúp React track từng item — KHÔNG dùng index!
{products.map((product) => (
  <ProductCard key={product.id} product={product} />  // ✅ dùng id
))}
```

---

### Q2.2: Giải thích các hooks phổ biến và khi nào dùng?

**Trả lời:**

```tsx
// useState — quản lý state đơn giản
const [selectedIndex, setSelectedIndex] = useState(0);

// useEffect — side effects (fetch data, subscriptions, DOM manipulation)
useEffect(() => {
  trackEcommerceEvent({ event: 'view_item', items: [...] });
}, []); // [] = chỉ chạy 1 lần khi mount

// useRef — giữ mutable value qua re-renders, KHÔNG trigger re-render
const inputRef = useRef<HTMLInputElement>(null);
inputRef.current?.focus();

// useMemo — cache kết quả tính toán expensive
const sortedProducts = useMemo(
  () => products.sort((a, b) => a.title.localeCompare(b.title)),
  [products] // chỉ tính lại khi products thay đổi
);

// useCallback — cache function reference (tránh child re-render)
const handleUpdate = useCallback((lineId: string, qty: number) => {
  updateCartLine(lineId, qty);
}, []);
```

**Khi nào dùng `useMemo` / `useCallback`?**
- Khi tính toán **thật sự expensive** (sort 1000+ items, complex calculation)
- Khi truyền callback xuống **React.memo'd child**
- **KHÔNG** dùng cho mọi thứ — premature optimization

---

### Q2.3: Tại sao component bị re-render? Cách tối ưu?

**Trả lời:**

**Component re-render khi:**
1. **State** của nó thay đổi (`setState`)
2. **Props** thay đổi (parent re-render và truyền props mới)
3. **Parent** re-render → tất cả children re-render (mặc định)
4. **Context** mà nó consume thay đổi

**Cách tối ưu:**

```tsx
// 1. React.memo — skip re-render nếu props không đổi
const ProductCard = React.memo(function ProductCard({ product }: Props) {
  return <div>{product.title}</div>;
});

// 2. Tách state xuống component con — tránh re-render cây lớn
// ❌ Xấu — toàn bộ page re-render khi hover
function Page() {
  const [hovered, setHovered] = useState(false);
  return (
    <div>
      <HeavyComponent />
      <button onMouseEnter={() => setHovered(true)}>Hover</button>
    </div>
  );
}

// ✅ Tốt — chỉ HoverButton re-render
function Page() {
  return (
    <div>
      <HeavyComponent />
      <HoverButton />
    </div>
  );
}

// 3. Children pattern — tránh re-render children khi parent state thay đổi
function Layout({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0);
  // children KHÔNG re-render khi count thay đổi
  return <div>{children}<p>{count}</p></div>;
}
```

---

### Q2.4: Controlled vs Uncontrolled components?

**Trả lời:**

```tsx
// Controlled — React quản lý giá trị, mỗi keystroke gọi setState
function Controlled() {
  const [value, setValue] = useState('');
  return <input value={value} onChange={(e) => setValue(e.target.value)} />;
}
// Ưu: validate theo từng keystroke, format input, conditional rendering
// Nhược: nhiều re-render hơn

// Uncontrolled — DOM tự quản lý, đọc giá trị khi cần (ref hoặc FormData)
function Uncontrolled() {
  return (
    <form onSubmit={(e) => {
      const formData = new FormData(e.currentTarget);
      console.log(formData.get('query'));
    }}>
      <input name="query" defaultValue="" />
    </form>
  );
}
// Ưu: ít re-render, đơn giản cho form submit
// Nhược: không validate real-time
```

> Trong project: Search page dùng **uncontrolled** (`defaultValue` + form submit). VariantSelector dùng **controlled** (state-driven).

---

## 3. Next.js

### Q3.1: SSR, SSG, ISR, CSR — giải thích và khi nào dùng?

**Trả lời:**

| Rendering | Thời điểm render | Khi nào dùng | Ví dụ |
|-----------|------------------|--------------|-------|
| **SSG** (Static Site Generation) | Build time | Content ít thay đổi | Product detail pages |
| **ISR** (Incremental Static Regeneration) | Build + revalidate sau N giây | Content thay đổi có chu kỳ | Product listing |
| **SSR** (Server-Side Rendering) | Mỗi request | Content phụ thuộc user/request | Search results, cart |
| **CSR** (Client-Side Rendering) | Browser (client) | Interactive UI, user-specific | Cart drawer, variant selector |

```tsx
// SSG — generateStaticParams + revalidate
export async function generateStaticParams() {
  const { products } = await getProducts({ first: 50 });
  return products.map((p) => ({ handle: p.handle }));
}
// Trang /products/[handle] được pre-render lúc build

// ISR — revalidate trong fetch options
const data = await storefrontFetch(query, vars, { revalidate: 60 });
// Cache 60 giây, sau đó regenerate

// SSR — dynamic page, mỗi request fetch mới
export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const { products } = await getProducts({ query: params.q });
  // Fetch mới mỗi lần user search
}

// CSR — 'use client' directive
'use client';
export function CartClient() {
  const [cart, setCart] = useState(null);
  useEffect(() => { fetch('/api/cart/get')... }, []);
}
```

---

### Q3.2: Server Components vs Client Components?

**Trả lời:**

| | Server Component | Client Component |
|--|-----------------|-----------------|
| Directive | Mặc định (không cần khai báo) | `'use client'` |
| Render ở | Server | Server (initial) + Client (hydration) |
| Dùng hooks? | ❌ Không | ✅ useState, useEffect, ... |
| Event handlers? | ❌ Không | ✅ onClick, onChange, ... |
| Access server? | ✅ DB, file system, env vars | ❌ Chỉ public env vars |
| Bundle size | Không gửi JS xuống client | JS được gửi xuống client |

**Nguyên tắc:** Mặc định dùng Server Component. Chỉ chuyển sang Client Component khi cần:
- **Interactivity** (state, events)
- **Browser APIs** (localStorage, window)
- **Hooks** (useState, useEffect)

```
project/
├── ProductCard.tsx          ← Server Component (chỉ render, không interactive)
├── ProductGrid.tsx          ← Server Component
├── ProductGallery.tsx       ← 'use client' (cần useState cho image selection)
├── VariantSelector.tsx      ← 'use client' (cần state + onClick)
├── AddToCartButton.tsx      ← 'use client' (cần state + fetch)
└── CartClient.tsx           ← 'use client' (cần useState + useEffect)
```

---

### Q3.3: App Router vs Pages Router?

**Trả lời:**

| Tiêu chí | App Router (mới) | Pages Router (cũ) |
|----------|-----------------|-------------------|
| Thư mục | `app/` | `pages/` |
| Layouts | Nested layouts (layout.tsx) | `_app.tsx` (1 level) |
| Data fetching | `async` Server Components | `getServerSideProps`, `getStaticProps` |
| Loading UI | `loading.tsx` (streaming) | Manual |
| Error handling | `error.tsx` | `_error.tsx` |
| Server Components | ✅ Mặc định | ❌ Không hỗ trợ |
| Metadata | `metadata` export / `generateMetadata` | `<Head>` component |

**Project này dùng App Router** vì:
- Server Components giảm JS gửi xuống client
- Nested layouts tự nhiên hơn
- Streaming + Suspense built-in
- `generateMetadata` cho SEO dynamic

---

### Q3.4: Middleware trong Next.js dùng khi nào?

**Trả lời:**

Middleware chạy **trước mỗi request**, ở Edge Runtime. Dùng cho:

```typescript
// middleware.ts — ở root project
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 1. Redirect cũ → mới
  if (request.nextUrl.pathname === '/old-product') {
    return NextResponse.redirect(new URL('/products/new-product', request.url));
  }

  // 2. Geolocation-based redirect (US/EU market)
  const country = request.geo?.country;
  if (country === 'DE' && !request.nextUrl.pathname.startsWith('/eu')) {
    return NextResponse.redirect(new URL('/eu' + request.nextUrl.pathname, request.url));
  }

  // 3. Authentication check
  const token = request.cookies.get('auth-token');
  if (request.nextUrl.pathname.startsWith('/account') && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
```

---

## 4. Shopify — Liquid & Storefront API

### Q4.1: Liquid template language — objects, tags, filters?

**Trả lời:**

Liquid là template language của Shopify, có 3 thành phần chính:

```liquid
{%- comment -%} 1. OBJECTS — xuất dữ liệu {%- endcomment -%}
{{ product.title }}
{{ product.price | money }}
{{ product.featured_image | image_url: width: 400 }}

{%- comment -%} 2. TAGS — logic {%- endcomment -%}
{% if product.available %}
  <button>Add to Cart</button>
{% else %}
  <button disabled>Sold Out</button>
{% endif %}

{% for product in collection.products %}
  <div class="product-card">
    <h3>{{ product.title }}</h3>
    <p>{{ product.price | money }}</p>
  </div>
{% endfor %}

{%- comment -%} 3. FILTERS — transform data {%- endcomment -%}
{{ 'hello world' | capitalize }}          → Hello world
{{ product.price | money }}               → $29.99
{{ product.title | handleize }}           → 'my-product'
{{ 'now' | date: '%Y-%m-%d' }}            → 2024-10-15
{{ product.description | truncate: 100 }} → First 100 chars...
```

---

### Q4.2: Section và Schema trong Shopify theme?

**Trả lời:**

```liquid
{%- comment -%} sections/featured-products.liquid {%- endcomment -%}

<section class="featured-products">
  <h2>{{ section.settings.heading }}</h2>
  <div class="grid">
    {% for block in section.blocks %}
      {% case block.type %}
        {% when 'product' %}
          {% assign product = block.settings.product %}
          <div class="product-card" {{ block.shopify_attributes }}>
            <img src="{{ product.featured_image | image_url: width: 400 }}" alt="{{ product.title }}">
            <h3>{{ product.title }}</h3>
            <p>{{ product.price | money }}</p>
          </div>
      {% endcase %}
    {% endfor %}
  </div>
</section>

{% schema %}
{
  "name": "Featured Products",
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Heading",
      "default": "Featured Products"
    }
  ],
  "blocks": [
    {
      "type": "product",
      "name": "Product",
      "settings": [
        {
          "type": "product",
          "id": "product",
          "label": "Product"
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "Featured Products",
      "blocks": []
    }
  ]
}
{% endschema %}
```

**Schema** định nghĩa:
- `settings` — cấu hình cho section (text, image, color, ...)
- `blocks` — các khối con có thể thêm/xóa/sắp xếp
- `presets` — template mặc định khi thêm section mới

---

### Q4.3: Shopify Storefront API — GraphQL queries?

**Trả lời:**

```graphql
# Lấy danh sách sản phẩm
query GetProducts($first: Int!) {
  products(first: $first, sortKey: BEST_SELLING) {
    nodes {
      id
      handle
      title
      description
      featuredImage { url altText width height }
      variants(first: 10) {
        nodes {
          id
          title
          availableForSale
          price { amount currencyCode }
          compareAtPrice { amount currencyCode }
          selectedOptions { name value }
        }
      }
    }
    pageInfo { hasNextPage endCursor }
  }
}

# Tạo cart
mutation CreateCart($input: CartInput!) {
  cartCreate(input: $input) {
    cart {
      id
      checkoutUrl
      totalQuantity
      lines(first: 100) { nodes { id quantity ... } }
      cost { totalAmount { amount currencyCode } }
    }
    userErrors { field message }
  }
}

# Thêm sản phẩm vào cart
mutation AddToCart($cartId: ID!, $lines: [CartLineInput!]!) {
  cartLinesAdd(cartId: $cartId, lines: $lines) {
    cart { ...CartFragment }
    userErrors { field message }
  }
}
```

**Authentication:**
- **Storefront API** → dùng `X-Shopify-Storefront-Access-Token` header (public, read-only + cart)
- **Admin API** → dùng `X-Shopify-Access-Token` header (private, full CRUD) — KHÔNG expose ra client

> Trong project: `lib/shopify/storefrontClient.ts` sử dụng Storefront Access Token, chỉ chạy server-side.

---

### Q4.4: Metafields và Metaobjects là gì?

**Trả lời:**

- **Metafields** = custom data gắn vào product/collection/order/... (key-value store)
- **Metaobjects** = custom content types tự định nghĩa (như CMS entries)

```graphql
# Lấy metafield của product
query {
  product(handle: "my-product") {
    metafield(namespace: "custom", key: "care_instructions") {
      value
      type
    }
    # Hoặc lấy nhiều metafields
    metafields(identifiers: [
      { namespace: "custom", key: "material" },
      { namespace: "custom", key: "weight" }
    ]) {
      key
      value
    }
  }
}
```

Dùng cho: thông số kỹ thuật, hướng dẫn sử dụng, size chart, custom badges, ...

---

## 5. Headless Shopify

### Q5.1: Headless Shopify là gì? So sánh các cách tiếp cận?

**Trả lời:**

**Headless** = tách frontend (presentation layer) khỏi Shopify backend. Frontend giao tiếp với Shopify qua **Storefront API**.

| Approach | Framework | Ưu điểm | Nhược điểm |
|----------|-----------|---------|------------|
| **Hydrogen** | Remix (by Shopify) | Tối ưu cho Shopify, built-in cart/checkout hooks | Vendor lock-in, cộng đồng nhỏ hơn |
| **Next.js** | Next.js | Cộng đồng lớn, linh hoạt, ecosystem phong phú | Tự build integrations |
| **Gatsby** | Gatsby | Static-first, plugin ecosystem | Ít phù hợp dynamic e-commerce |
| **Custom SPA** | React/Vue | Tự do hoàn toàn | Mất SEO, tự handle mọi thứ |

**Kiến trúc Headless:**

```
┌─────────────────┐     GraphQL      ┌──────────────────┐
│   Next.js App   │ ◄──────────────► │   Shopify Store   │
│   (Frontend)    │   Storefront API │   (Backend/CMS)   │
│                 │                  │   Products, Cart,  │
│ - React/TS      │                  │   Checkout, Orders │
│ - SSR/SSG       │                  │   Payments         │
│ - Tailwind      │                  └──────────────────┘
│ - Custom UI     │
└─────────────────┘
```

> Project này dùng **Next.js** vì: linh hoạt, cộng đồng lớn, App Router + Server Components tối ưu performance, phù hợp yêu cầu JD.

---

### Q5.2: Hydrogen framework — kiến trúc?

**Trả lời:**

```
Hydrogen = Remix + Shopify-specific packages

@shopify/hydrogen          — React hooks & components cho Shopify
@shopify/hydrogen-react    — UI components (dùng được với Next.js)
@shopify/remix-oxygen      — Deploy lên Shopify Oxygen (edge hosting)

Hydrogen cung cấp:
- <Money> component — format tiền tệ
- <Image> component — optimized Shopify images  
- useCart() hook — quản lý cart state
- useShop() hook — shop config
- Analytics — built-in Shopify Analytics
```

**So sánh Hydrogen vs Next.js cho project thực tế:**

Chọn **Hydrogen** khi: team nhỏ, chỉ dùng Shopify, muốn ship nhanh
Chọn **Next.js** khi: cần customize nhiều, multi-vendor, team đã quen Next.js

---

## 6. E-commerce Flow & SEO

### Q6.1: Mô tả E-commerce flow chuẩn?

**Trả lời:**

```
1. DISCOVERY
   Home Page → Collection/Category → Product Listing
   (SEO, ads, social media drive traffic)

2. PRODUCT DETAIL (PDP)
   View images → Select variant (size/color) → Read description
   ↓ view_item event (analytics)

3. ADD TO CART
   Click "Add to Cart" → Cart drawer/notification
   ↓ add_to_cart event

4. CART REVIEW
   Review items → Update quantity → Apply discount code
   ↓ view_cart event

5. CHECKOUT
   Shipping info → Payment → Order confirmation
   ↓ begin_checkout → add_payment_info → purchase events

6. POST-PURCHASE
   Order confirmation email → Tracking → Review request
```

> Trong project: Home (`/`) → Products (`/products`) → PDP (`/products/[handle]`) → Cart (`/cart`) → Checkout (redirect to Shopify)

---

### Q6.2: SEO cho e-commerce — cần tối ưu những gì?

**Trả lời:**

**1. Technical SEO:**
```tsx
// Metadata — mỗi page có title, description, canonical riêng
export async function generateMetadata({ params }): Promise<Metadata> {
  const product = await getProductByHandle(params.handle);
  return createMetadata({
    title: product.seo.title || product.title,
    description: product.seo.description || product.description,
    path: `/products/${product.handle}`,
    image: product.featuredImage?.url,
  });
}

// Sitemap — liệt kê tất cả pages cho search engines
// app/sitemap.ts → /sitemap.xml

// Robots.txt — chỉ dẫn crawlers
// Disallow: /api/, /cart (trang không cần index)
```

**2. Structured Data (JSON-LD):**
```tsx
// Product structured data → rich snippets trên Google
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: product.title,
  image: product.images.map(img => img.url),
  brand: { '@type': 'Brand', name: product.vendor },
  offers: {
    '@type': 'AggregateOffer',
    lowPrice: '129.99',
    highPrice: '279.99',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
};
// → Google hiển thị giá, review stars, availability trên SERP

// Breadcrumb structured data
// → Google hiển thị: Home > Products > Classic Leather Bag
```

**3. Core Web Vitals:**
- **LCP** (Largest Contentful Paint) < 2.5s → `priority` cho hero image
- **INP** (Interaction to Next Paint) < 200ms → giảm JS, optimize event handlers
- **CLS** (Cumulative Layout Shift) < 0.1 → set width/height cho images, skeleton loading

---

### Q6.3: CRO (Conversion Rate Optimization) — best practices?

**Trả lời:**

```
1. Giảm friction trong checkout:
   - Guest checkout (không bắt đăng ký)
   - Ít bước nhất có thể
   - Hiển thị shipping cost sớm

2. Trust signals:
   - Reviews, ratings
   - Secure payment badges
   - Return policy rõ ràng

3. Product page optimization:
   - High-quality images (multiple angles, zoom)
   - Clear CTA button ("Add to Cart" nổi bật)
   - Urgency indicators (stock count, limited time)
   - Size guide, material info

4. Cart optimization:
   - Cart abandonment recovery (email, notification)
   - Upsell/cross-sell recommendations
   - Persistent cart (cookie-based — như project này)

5. Performance:
   - Page load < 3s (mỗi giây chậm = -7% conversion)
   - Mobile-first (60%+ traffic từ mobile)
```

---

## 7. Tracking & Analytics

### Q7.1: Cách integrate GA4 với Next.js?

**Trả lời:**

```tsx
// 1. Load gtag script bằng next/script (afterInteractive — không block render)
import Script from 'next/script';

export function Ga4() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
        strategy="afterInteractive"  // Load sau khi page interactive
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA4_ID}');
        `}
      </Script>
    </>
  );
}

// 2. Track e-commerce events
function trackViewItem(product: Product, variant: ProductVariant) {
  window.gtag('event', 'view_item', {
    currency: 'USD',
    value: parseFloat(variant.price.amount),
    items: [{
      item_id: variant.id,
      item_name: product.title,
      item_brand: product.vendor,
      item_category: product.productType,
      price: parseFloat(variant.price.amount),
      item_variant: variant.title,
    }],
  });
}
```

---

### Q7.2: Facebook Pixel và TikTok Pixel — cách implement?

**Trả lời:**

```tsx
// Facebook Pixel — standard events
fbq('track', 'ViewContent', {
  content_ids: ['product-123'],
  content_type: 'product',
  currency: 'USD',
  value: 129.99,
});

fbq('track', 'AddToCart', { ... });
fbq('track', 'InitiateCheckout', { ... });
fbq('track', 'Purchase', { value: 259.98, currency: 'USD' });

// TikTok Pixel — tương tự
ttq.track('ViewContent', { content_id: 'product-123', content_type: 'product', value: 129.99, currency: 'USD' });
ttq.track('AddToCart', { ... });
ttq.track('CompletePayment', { ... });
```

**Best practice trong project:**
```typescript
// Centralized event tracking — 1 function gửi đến tất cả platforms
// lib/analytics/ecommerce.ts
export function trackEcommerceEvent(event: EcommerceEvent) {
  // GA4
  if (window.gtag) { window.gtag('event', event.event, { ... }); }
  // Meta Pixel
  if (window.fbq) { window.fbq('track', mapEvent(event.event), { ... }); }
  // TikTok Pixel
  if (window.ttq) { window.ttq.track(mapEvent(event.event), { ... }); }
}

// Usage — chỉ gọi 1 function
trackEcommerceEvent({
  event: 'add_to_cart',
  currency: 'USD',
  value: 129.99,
  items: [productToItem(product, variant)],
});
```

---

### Q7.3: Server-side tracking vs Client-side tracking?

**Trả lời:**

| | Client-side | Server-side |
|--|-------------|-------------|
| Implement | JS snippet trên browser | API call từ server |
| Ad blockers | ❌ Bị chặn (~30% users) | ✅ Không bị chặn |
| Accuracy | Thấp hơn | Cao hơn |
| Ví dụ | gtag.js, fbq pixel | Meta Conversions API, GA4 Measurement Protocol |
| Khi nào dùng | Page views, UI interactions | Purchase events, high-value conversions |

**Best practice:** Dùng **cả hai** (dual tracking) — client-side cho real-time, server-side cho accuracy. Shopify hỗ trợ server-side tracking qua **Web Pixels** và **Customer Events API**.

---

## 8. HTML5, CSS3 & Responsive Design

### Q8.1: Flexbox vs Grid — khi nào dùng?

**Trả lời:**

```css
/* FLEXBOX — 1 chiều (row HOẶC column) */
/* Dùng cho: navigation, button groups, card content layout */
.header-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

/* GRID — 2 chiều (row VÀ column) */
/* Dùng cho: product grid, page layout, dashboard */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}
```

**Quy tắc:**
- **Flexbox**: content-first (items quyết định layout)
- **Grid**: layout-first (grid quyết định items)

Trong project dùng Tailwind:
```tsx
// Flexbox — header navigation
<nav className="flex items-center justify-between">

// Grid — product listing
<div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4">
```

---

### Q8.2: Responsive design strategies?

**Trả lời:**

```css
/* Mobile-first approach — base styles cho mobile, thêm breakpoints cho desktop */

/* Tailwind CSS breakpoints */
/* sm: 640px, md: 768px, lg: 1024px, xl: 1280px, 2xl: 1536px */
```

```tsx
// Responsive product grid
<div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
  {/* Mobile: 2 cột, Tablet: 3 cột, Desktop: 4 cột */}
</div>

// Responsive image — srcset tự động
<Image
  src={product.featuredImage.url}
  alt={product.title}
  fill
  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
  // Browser chọn size phù hợp → giảm bandwidth
/>

// Responsive typography
<h1 className="text-2xl sm:text-3xl lg:text-5xl">
```

---

### Q8.3: Accessibility (a11y) — những gì cần đảm bảo?

**Trả lời:**

```tsx
// 1. Semantic HTML
<header>...</header>
<nav aria-label="Main navigation">...</nav>
<main id="main-content">...</main>
<footer>...</footer>

// 2. Skip navigation — keyboard users skip header
<a href="#main-content" className="sr-only focus:not-sr-only">
  Skip to content
</a>

// 3. ARIA labels cho interactive elements không có text
<button aria-label="Search">
  <SearchIcon />
</button>
<button aria-label="Decrease quantity">−</button>

// 4. Alt text cho images
<Image alt={product.title} ... />       // ✅ Descriptive
<Image alt="" role="presentation" ... /> // ✅ Decorative (để trống)
<Image alt="image123.jpg" ... />         // ❌ Filename

// 5. Form labels
<label htmlFor="sort">Sort by:</label>
<select id="sort" name="sort">...</select>

// 6. aria-pressed cho toggle buttons
<button aria-pressed={isSelected}>Brown</button>

// 7. role="status" cho live regions
<p role="status">Added to cart!</p>
// Screen reader thông báo khi text thay đổi

// 8. Focus management
// Sau khi đóng modal → focus về trigger button
// Tab order logic: header → main content → footer
```

---

## 9. Testing

### Q9.1: Unit test vs Integration test vs E2E test?

**Trả lời:**

```
Testing Pyramid:

        /\
       /E2E\          ← Ít nhất, chậm nhất, đắt nhất
      /______\            Playwright: full user flows
     /        \
    /Integration\      ← Vừa phải
   /______________\       RTL: component + API interactions
  /                \
 /   Unit Tests     \  ← Nhiều nhất, nhanh nhất, rẻ nhất
/____________________\    Vitest: pure functions, utils
```

---

### Q9.2: Vitest — viết unit test thế nào?

**Trả lời:**

```typescript
// tests/unit/money.test.ts
import { describe, it, expect } from 'vitest';
import { formatMoney, calculateDiscount } from '@/lib/utils/money';

describe('formatMoney', () => {
  it('formats USD correctly', () => {
    expect(formatMoney('129.99', 'USD')).toBe('$129.99');
  });

  it('formats zero', () => {
    expect(formatMoney('0.00', 'USD')).toBe('$0.00');
  });
});

describe('calculateDiscount', () => {
  it('calculates percentage discount', () => {
    expect(calculateDiscount('129.99', '159.99')).toBe(19);
  });

  it('returns null when no compare price', () => {
    expect(calculateDiscount('100', null)).toBeNull();
  });
});
```

---

### Q9.3: React Testing Library — philosophy và cách dùng?

**Trả lời:**

> "The more your tests resemble the way your software is used, the more confidence they can give you."

```tsx
import { render, screen, fireEvent } from '@testing-library/react';

// Test component như user thấy — KHÔNG test implementation details
describe('ProductCard', () => {
  it('renders product info', () => {
    render(<ProductCard product={mockProduct} />);
    
    // Query by accessible role/text — như user thấy
    expect(screen.getByText('Classic Leather Bag')).toBeInTheDocument();
    expect(screen.getByText('$129.99')).toBeInTheDocument();
    expect(screen.getByAltText('Classic Leather Bag')).toBeInTheDocument();
  });

  it('shows sold out badge when unavailable', () => {
    render(<ProductCard product={soldOutProduct} />);
    expect(screen.getByText('Sold Out')).toBeInTheDocument();
  });
});

// Priority queries (từ recommended → ít recommended):
// 1. getByRole — accessible role
// 2. getByText — visible text
// 3. getByLabelText — form labels
// 4. getByPlaceholderText
// 5. getByAltText — images
// 6. getByTestId — last resort
```

---

### Q9.4: Playwright — viết E2E test thế nào?

**Trả lời:**

```typescript
// tests/e2e/smoke.spec.ts
import { test, expect } from '@playwright/test';

test('full shopping flow', async ({ page }) => {
  // 1. Visit homepage
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Gems United');

  // 2. Navigate to product
  await page.click('text=Classic Leather Bag');
  await expect(page).toHaveURL('/products/classic-leather-bag');

  // 3. Add to cart
  await page.click('text=Add to Cart');
  await expect(page.locator('text=Added to cart!')).toBeVisible();

  // 4. Go to cart
  await page.goto('/cart');
  await expect(page.locator('text=Classic Leather Bag')).toBeVisible();
  await expect(page.locator('text=Order Summary')).toBeVisible();
});

// Test responsive
test('mobile navigation works', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE
  await page.goto('/');
  // ...test mobile layout
});
```

---

## 10. Performance Optimization

### Q10.1: Cách tối ưu performance cho Next.js e-commerce app?

**Trả lời:**

```tsx
// 1. IMAGE OPTIMIZATION — next/image tự động
<Image
  src={product.featuredImage.url}
  alt={product.title}
  fill
  sizes="(min-width: 1024px) 25vw, 50vw"  // Responsive sizes
  priority  // LCP image — preload
  // Next.js tự: resize, convert WebP/AVIF, lazy load
/>

// 2. CODE SPLITTING — dynamic imports
import dynamic from 'next/dynamic';
const ProductGallery = dynamic(() => import('./ProductGallery'), {
  loading: () => <div className="aspect-square bg-gray-200 animate-pulse" />,
});

// 3. SERVER COMPONENTS — giảm client JS bundle
// ProductCard, ProductGrid = Server Components → 0 KB JS gửi xuống client
// Chỉ interactive components (VariantSelector, AddToCart) là Client Components

// 4. DATA CACHING — Next.js fetch cache
await storefrontFetch(query, vars, { revalidate: 60 });
// Cache 60 giây → giảm API calls

// 5. STREAMING — loading.tsx
// Page shell render ngay → data stream vào sau
// User thấy skeleton thay vì blank page

// 6. FONT OPTIMIZATION
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'] });
// Next.js tự host font → không call Google Fonts → giảm latency

// 7. THIRD-PARTY SCRIPTS — afterInteractive
<Script src="..." strategy="afterInteractive" />
// Analytics scripts KHÔNG block page render
```

---

### Q10.2: Core Web Vitals — cách đo và cải thiện?

**Trả lời:**

```
LCP (Largest Contentful Paint) — target: < 2.5s
├── Nguyên nhân chậm: large images, render-blocking resources, slow server
├── Cải thiện:
│   ├── priority prop cho hero image
│   ├── Preload critical resources
│   ├── SSR/SSG (không chờ client render)
│   └── CDN cho static assets
│
INP (Interaction to Next Paint) — target: < 200ms
├── Nguyên nhân chậm: long tasks, heavy JS, unoptimized event handlers
├── Cải thiện:
│   ├── Code splitting (giảm JS)
│   ├── Server Components (giảm hydration)
│   ├── useTransition cho non-urgent updates
│   └── Debounce expensive operations
│
CLS (Cumulative Layout Shift) — target: < 0.1
├── Nguyên nhân: images without dimensions, dynamic content, web fonts
├── Cải thiện:
│   ├── Set width/height cho images (next/image tự làm)
│   ├── Skeleton loading (loading.tsx)
│   ├── font-display: swap + preload fonts
│   └── Tránh inject content above fold
```

**Công cụ đo:**
- **Lighthouse** (Chrome DevTools) — lab data
- **PageSpeed Insights** — field + lab data
- **Web Vitals Chrome Extension** — real-time
- **Next.js Analytics** — built-in reporting

---

## 11. Câu hỏi tình huống & Behavioral

### Q11.1: "Mô tả dự án FE phức tạp nhất bạn từng làm?"

**Gợi ý trả lời (dựa trên project này):**

> "Tôi đã xây dựng một Shopify Headless Storefront bằng Next.js 14 App Router + TypeScript. Project bao gồm:
>
> **Thách thức:**
> - Tích hợp Shopify Storefront API (GraphQL) với typed client
> - Cart management server-side (cookie-based, không expose token)
> - SEO optimization (dynamic metadata, JSON-LD structured data, sitemap)
> - Multi-platform tracking (GA4, Meta Pixel, TikTok Pixel)
>
> **Giải pháp:**
> - Tạo generic GraphQL client `storefrontFetch<TData, TVars>()` — type-safe, reusable
> - Cart mutations qua API Routes → giữ Storefront Token server-side
> - Mock mode cho development — chạy không cần Shopify credentials
> - Centralized analytics layer — 1 function gửi events đến tất cả platforms
>
> **Kết quả:**
> - Lighthouse Performance 95+, SEO 100
> - Product pages pre-rendered (SSG) → load < 1s
> - Fully typed — 0 `any` trong codebase"

---

### Q11.2: "Bạn xử lý performance issue thế nào?"

**Gợi ý trả lời:**

> 1. **Đo trước** — chạy Lighthouse, check Core Web Vitals, identify bottleneck
> 2. **Phân tích** — dùng Chrome DevTools Performance tab, Next.js bundle analyzer
> 3. **Ưu tiên** — fix vấn đề có impact lớn nhất trước (thường là LCP)
> 4. **Giải quyết từng cái**:
>    - Nếu LCP chậm → optimize images, add `priority`, preload
>    - Nếu JS quá lớn → code splitting, dynamic imports, Server Components
>    - Nếu CLS cao → skeleton loading, set image dimensions
> 5. **Đo lại** — so sánh trước/sau, đảm bảo không regression
> 6. **Monitor** — setup alerting cho Core Web Vitals

---

### Q11.3: "Bạn phối hợp với Backend/Design thế nào?"

**Gợi ý trả lời:**

> - **Với Backend:** Thống nhất API contract trước (request/response types), review schema GraphQL cùng nhau. Dùng mock data để develop song song.
> - **Với Design:** Review Figma design trước khi code, hỏi rõ responsive behavior, interactive states (hover, loading, error, empty). Feedback sớm nếu design khó implement hoặc ảnh hưởng performance.
> - **Communication:** Stand-up hàng ngày, PR reviews, document decisions.

---

### Q11.4: "Khi gặp bug production, bạn xử lý thế nào?"

**Gợi ý trả lời:**

> 1. **Reproduce** — tái hiện bug trên staging/local
> 2. **Assess severity** — ảnh hưởng bao nhiêu users? Revenue impact?
> 3. **Hotfix nếu critical** — quick fix + deploy, refactor sau
> 4. **Isolate** — tìm root cause (git bisect, logs, error tracking)
> 5. **Fix** — viết test reproduce bug trước, sau đó fix
> 6. **Test** — unit test + manual test + staging verify
> 7. **Deploy** — deploy + monitor logs/metrics
> 8. **Post-mortem** — document root cause, prevention measures

---

### Q11.5: "Bạn có câu hỏi gì cho chúng tôi không?"

**Nên hỏi:**

1. "Team hiện tại dùng Shopify theme (Liquid) hay Headless? Tỷ lệ như thế nào?"
2. "Stack hiện tại của team là gì? Có dùng Hydrogen hay Next.js?"
3. "Quy trình development: code review, CI/CD, deployment?"
4. "Thị trường chính là US/EU — có xử lý multi-language/multi-currency không?"
5. "Team size và structure? Frontend có bao nhiêu người?"
6. "Biggest technical challenge hiện tại là gì?"

---

## 📌 TÓM TẮT NHANH — Keywords cần nhớ

| Chủ đề | Keywords |
|--------|----------|
| TypeScript | Generics, Union Types, Utility Types, Type Narrowing, `unknown` > `any` |
| React | Virtual DOM, Reconciliation, Hooks, Server Components, Re-render optimization |
| Next.js | App Router, SSR/SSG/ISR, `generateStaticParams`, Metadata API, Middleware |
| Shopify | Liquid, Storefront API, GraphQL, Metafields, Cart API, Sections/Schema |
| Headless | Hydrogen, Remix, `@shopify/hydrogen-react`, Decoupled architecture |
| SEO | JSON-LD, Open Graph, Sitemap, Robots, Core Web Vitals, Canonical URLs |
| Analytics | GA4 gtag, Meta Pixel fbq, TikTok ttq, E-commerce events, Server-side tracking |
| Performance | Code splitting, Image optimization, Server Components, Streaming, Caching |
| Testing | Vitest, React Testing Library, Playwright, Testing Pyramid |
| A11y | Semantic HTML, ARIA, Skip navigation, Focus management, Screen readers |
