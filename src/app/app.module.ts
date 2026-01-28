import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TodosComponent } from './component/todos/todos.component';
import { AllComponent } from './component/all/all.component';
import { HttpClientModule } from "@angular/common/http";
import { OneComponent } from './component/one/one.component';
import { TwoComponent } from './component/two/two.component';
import { ThreeComponent } from './component/three/three.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    TodosComponent,
    AllComponent,
    OneComponent,
    TwoComponent,
    ThreeComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
