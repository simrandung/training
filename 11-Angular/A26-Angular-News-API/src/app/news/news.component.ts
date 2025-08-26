import { Component, OnInit } from '@angular/core';
import { NewsserviceService } from '../newsservice.service';

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.css']
})
export class NewsComponent implements OnInit {
   service:NewsserviceService;
  
  value: any;
  values = 'Ramesh';
  
  constructor(service: NewsserviceService) {
     this.service = service;
  }
  ngOnInit(): any {
    this.newsapicall();
  };

  newsapicall(): any {
    this.service.fetchnews().subscribe((Response: any)=> {
      this.value=Response;
      console.log(this.value);
    },
    (error : any)=> {
      console.log(error);

    },
    );
  }
}
