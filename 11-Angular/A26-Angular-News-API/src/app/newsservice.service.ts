import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class NewsserviceService {
      http: HttpClient;
      value: any;

      constructor(http: HttpClient) {
        this.http = http;
      }
      fetched: boolean = false;

      fetchnews() : any{
        return this.http.get('https://newsapi.org/v2/top-headlines?country=us&apiKey=7f118af83e1b48f6939fc5096e89fd22')};
   
  }

