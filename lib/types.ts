// لایه api :
export interface Product {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  rating: number;
  thumbnail: string;
}

export interface Comment {
  id: number;
  body: string;
  user: {
    username: string;
  };
}

