import { Component } from '@angular/core';

@Component({
  selector: 'app-books-list',
  templateUrl: './books-list.component.html',
  styleUrls: ['./books-list.component.css']
})
export class BooksListComponent {

  books: Books[] = [
    {
      bookname:"Atomic Habits",
      bookauthor:"James Clear",
      bookgenre:"LifeStyle",
      imageUrl: "https://cultivatewhatmatters.com/cdn/shop/articles/atomic-habits.jpg?v=1624827508"
    },
    {
      bookname:"Ikigai",
      bookauthor:"Hector Garcia",
      bookgenre:"Mystry",
      imageUrl: "https://miro.medium.com/v2/resize:fit:1400/0*tQ0CdoTItIGpDjLG"
    },
    {
      bookname:"Malgudi Days",
      bookauthor:"R K Narayan",
      bookgenre:"fiction",
      imageUrl:"https://admin.indiantelevision.com/sites/default/files/styles/smartcrop_800x800/public/images/tv-images/2021/03/15/mal.jpg?itok=w1BDnVS3"
    },
     {
      bookname:"The Shape of things to come",
      bookauthor:"James Clear",
      bookgenre:"LifeStyle",
      imageUrl: "https://images-na.ssl-images-amazon.com/images/I/71zvHHzUnLL._AC_UL210_SR210,210_.jpg"
    },
    {
      bookname:"Alice in Wonderland",
      bookauthor:"Lewis Carrol",
      bookgenre:"Children Literature",
      imageUrl: "https://www.bigw.com.au/medias/sys_master/images/images/h4e/hb2/33447861452830.jpg"
    },
    {
      bookname:"Too Good To be True",
      bookauthor:"Prajakta Koli",
      bookgenre:"Contemporary Romance",
      imageUrl:"https://img.drz.lazcdn.com/static/np/p/aeca9b1f876f7f4578aabac1478f850d.png_960x960q80.png_.webp"
    },
    {
      bookname:"The White Tiger",
      bookauthor:"Aravind Adiga",
      bookgenre:"Literary Fiction",
      imageUrl:"https://m.media-amazon.com/images/I/81TQpJPgUtL._UF1000,1000_QL80_.jpg"
    },
    {
      bookname:"A Passage to India",
      bookauthor:"E.M. Forster",
      bookgenre:"Adventure",
      imageUrl:"https://www.theindianbookstore.in/cdn/shop/files/image-000_775041e1-29e7-4430-b238-8f424e04a622.png?v=1694539466"
    }
  ]

  cart : any[] = [];
  
addToCart (bookname:string){
    this.cart.push(bookname);
    console.log(this.cart);
    alert(`${bookname} added to cart`);

  }
  removeFromCart(index: number) {
  this.cart.splice(index, 1); 
}

}

class Books {
  bookname : string = "";
  bookauthor : string = "";
  bookgenre : string = "";
  imageUrl : string = "";

}
