export interface Transaction {

  id: string;

  type: 'income' | 'expense';

  category: 
    | 'Alimentación'
    | 'Transporte'
    | 'Vivienda'
    | 'Salud'
    | 'Ocio'
    | 'Salario'
    | 'Otros';

  date: string;

  amount: number;

  description?: string;

  receipt?: string;

}