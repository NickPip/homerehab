export const categories = ["ვარჯიში", "მასაჟი", "მობილობა"] as const;

export type Product = {
  id: string;
  name: string;
  category: (typeof categories)[number];
  price: number;
  description: string;
};

export const products: Product[] = [
  { id: "bands", name: "სავარჯიშო რეზინის ლენტები", category: "ვარჯიში", price: 29, description: "მარყუჟის ფორმის ელასტიკური ლენტების ნაკრები სხვადასხვა წინააღმდეგობით." },
  { id: "mat", name: "სავარჯიშო ხალიჩა", category: "ვარჯიში", price: 65, description: "დასახვევი ხალიჩა, რომელიც სახლში ვარჯიშისთვის რბილ ზედაპირს ქმნის." },
  { id: "ball", name: "მასაჟის ბურთი", category: "მასაჟი", price: 18, description: "კომპაქტური ბურთი ტექსტურირებული ზედაპირით." },
  { id: "roller", name: "მასაჟის როლერი", category: "მასაჟი", price: 49, description: "ცილინდრული ქაფის როლერი ტექსტურირებული ზედაპირით." },
  { id: "grip", name: "ხელის სავარჯიშო ბურთი", category: "მობილობა", price: 22, description: "ოვალური, რბილი სავარჯიშო ბურთი ხელში მოსაჭერად." },
  { id: "weights", name: "კოჭის საწონების წყვილი", category: "ვარჯიში", price: 59, description: "რბილი საწონები სამაგრებით, რომლებიც კოჭზე მაგრდება." },
];

export const deliveryFee = 5;

export function formatPrice(amount: number) {
  return `${amount.toFixed(2)} ₾`;
}
