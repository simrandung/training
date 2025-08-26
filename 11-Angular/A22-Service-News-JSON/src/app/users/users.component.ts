import { Component, OnInit } from '@angular/core';
import { NewslistService } from '../newslist.service';


@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit{
  user:{};
  constructor(newslist:NewslistService) {
    this.user = newslist.getNews();
  }
  ngOnInit(): void {
    
  }
}
