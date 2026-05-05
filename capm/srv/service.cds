using { my.bookshop as my } from '../db/schema';

service BookService {
    entity Books as projection on my.Books;
    entity Orders as projection on my.Orders;

    action orderSubmit(bookID : Integer, quantity : Integer) returns { message : String };
    action addStock(bookID : Integer, amount : Integer) returns { message : String };
    action removeStock(bookID : Integer, amount : Integer) returns { message : String };
}
