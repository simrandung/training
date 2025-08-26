import { Component, OnInit,Input } from '@angular/core';

@Component({
  selector: 'app-weather-details',
  templateUrl: './weather-details.component.html',
  styleUrls: ['./weather-details.component.css']
})
export class WeatherDetailsComponent implements OnInit{
  @Input() weatherData: data[] = [];

  searchTerm = "";
  searchedData?: data = undefined;
  ngOnInit(){}
  onChange(value: string){
    this.searchedData = this.weatherData.find(
      ({name}) => name.toLowerCase() === value.toLowerCase()
  );
      
    }


}

interface data {
  name:string;
  temperature:string;
  wind:string
  humidity:string;
}
