import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NewslistService {

  constructor() { }

  news =[
    {id:1,title:'New Title1',description: 'This is News Description1'},
    {id:2,title:'New Title2',description: 'This is News Description2'},
    {id:3,title:'News Title3',description: 'This is News Description3'},
    {id:4,title:'News Title4',description: 'This is News Description4'},
    {id:5,title:'News Title5',description: 'This is News Description5'},

  ]

  getNews(){
    return this.news;
  }
}
