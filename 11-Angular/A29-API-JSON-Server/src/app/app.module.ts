import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule }   from '@angular/forms';          // ← import here
import { HttpClientModule } from '@angular/common/http';

import { AppComponent }   from './app.component';
import { BankComponent }  from './bank/bank.component';   // ← import your component
import { BankAccountService } from './bank/bank-account.service';

@NgModule({
  declarations: [
    AppComponent,
    BankComponent,    // ← declare BankComponent here
  ],
  imports: [
    BrowserModule,
    FormsModule,      // ← add to imports, not declarations
    HttpClientModule, // ← so your service calls will work
  ],
  providers: [HttpClientModule,BankAccountService],
  bootstrap: [AppComponent]
})
export class AppModule { }
