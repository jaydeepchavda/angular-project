export interface CartProduct {
    id: number,
    title: string,
    description: string,
    price: number,
    category: string,
    thumbnail: string
}


export interface cartProductResponse {
    products: CartProduct[]
    total: number,
    skip: number,
    limit: number
}

export interface cartProductRequest {
    title: string,
    description: string,
    price: number,
    category: string
}

export interface updateProduct {
    id: number,
    title: string;
    description: string;
    price: number;
    category: string;
}