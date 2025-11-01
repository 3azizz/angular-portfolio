import { Component } from '@angular/core';
import { user } from '../user';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  
username : string = "Abdulaziz";
Nameplaceholder :string = "type your name here";
ageplaceholder : string = "type your age";
CountryPlaceHolder : string = " where are you from ?";
userCountry : string = "IRAQ";
children : number = 0;

childrenPlaceholder : string = "how much of kids you have ?";

age : number = 0;
users:user[]=[


  {name : 'aziz' , age : 30 , city : 'Cairo' , gender : 'Male' , grade : 40},
  {name : 'ahmed' , age : 50 , city : 'Kwait' , gender : 'Male' , grade : 20},
  {name : 'omar' , age : 18 , city : 'baghdad' , gender : 'Male' , grade : 100},
  {name : 'mohab' , age : 44 , city : 'california' , gender : 'Male' , grade : 10},
  {name : 'mona' , age : 25 , city : 'alexandria' , gender : 'Female' , grade : 70},
  {name : 'noor' , age : 15 , city : 'Germany' , gender : 'Female' , grade : 90},


]


printInConsolefn(){

  console.log(this.username , this.age , this.userCountry)
};


}
