namespace my.bookshop;
using { cuid, managed } from '@sap/cds/common';

entity Books : managed {
  key ID : Integer;
  title  : String;
  stock  : Integer;
}

entity Orders : cuid, managed {
  book : Association to Books;
  quantity : Integer;
}
