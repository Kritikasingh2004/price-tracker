export {};

declare global {
  type Product = {
    id: string;
    created_at: string;
    user_id: string;
    name: string;
    url: string;
    current_price: number;
    currency: string;
    image_url: string | null;
    updated_at: string | null;
  };

  type PriceHistory = {
    id: string;
    product_id: string;
    price: number;
    currency: string;
    checked_at: string;
  };

  type ScrapedProduct = {
    productName: string;
    currentPrice: number;
    currencyCode?: string;
    productImageUrl?: string;
  };
}
