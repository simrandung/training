import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  http:HttpClient;
  weatherData: Weather[] = [];

  constructor(http: HttpClient) {
    this.http = http;

   }
   fetched: boolean = false;

   fetchWeather(){
    this.http.get('.assets/weather.json').subscribe(data => {
      if(!this.fetched){
        this.myConvert(data);
        this.fetched = true;
      }
    })
   }
   myConvert(data: any) {
    for(let o of data){
      let w = new Weather(o.name, o.temperature, o.wind, o.humidity);
      this.weatherData.push(w);
    }
   }
}

export class Weather{
  name: string;
  temperature: string;
  wind: string;
  humidity: string;

  constructor(name: string, temperature: string, wind: string, humidity: string) {
    this.name = name;
    this.temperature = temperature;
    this.wind = wind;
    this.humidity = humidity;
  }
}
