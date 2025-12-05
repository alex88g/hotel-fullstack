export interface Hotel {
  id: number;
  name: string;
  imageUrl?: string;
}

export interface Room {
  id: number;
  number: string;
  capacity: number;
  hotelId: number;
  imageUrl?: string;
}
