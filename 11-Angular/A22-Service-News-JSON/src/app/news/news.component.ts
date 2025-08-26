import { Component,OnInit } from '@angular/core';
import { NewslistService } from '../newslist.service';

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.css']
})
export class NewsComponent implements OnInit{
  news:{};
  constructor(newslist:NewslistService) {
    this.news = newslist.getNews();
  }
  ngOnInit(): void {
    
  }


}
