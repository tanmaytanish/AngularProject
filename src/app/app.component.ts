import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'my-angular-app';

  name = '';
  mob = '';
  flat = '';
  city = '';

  localPeople : boolean = false;
  submitted: boolean = false;



  address = "Dahaliabag, Cuttack, 753011"
  phone = "+91 8458005099"
  showButton : boolean = true;
  colorName : string = "red";
  hidden = true;

  message = "";

  studentData = [
    {name: 'Alice', age: 30, grade: 'A'},
    {name: 'Bob', age: 22, grade: 'B'},
    {name: 'Charlie', age: 21, grade: 'A'},
    {name: 'David', age: 33, grade: 'C'},
    {name: 'Eva', age: 45, grade: 'B'}
  ]
student: any;



  // Methods
  showMessage() {
    alert("Button Clicked! Welcome " + this.name);
  }

  handleText(){
    this.message = "You have changed the text!";
  }

  toggleColor(){
    this.colorName = this.colorName === "red" ? "blue" : "red";
  }

  onSubmit(form: any) {
    console.log('Form Submitted!', form.value);
    this.submitted = true;
    // alert(`Hello ${this.name}, your address has been recorded!`);
  }

  testClick() {
  console.log("Test button clicked");
  alert("Test working");
}

}
