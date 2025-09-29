

export type OrderCardDto = {
    id:string;
    date:string;
    status:string;
    total:number;
    items:{
        name:string;
        quantity:number;
        price:number;
    }[]
}