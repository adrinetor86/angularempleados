import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { LoginComponent } from './components/auth/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { HeaderComponent } from './components/header/header.component';
import {ServiceEmpleados} from './services/service.empleados';
import {provideHttpClient} from '@angular/common/http';
import {FormsModule} from '@angular/forms';
import { PerfilComponent } from './components/perfil/perfil.component';
import { SubordinadosComponent } from './components/subordinados/subordinados.component';
import {ServiceAuth} from './services/service.auth';

@NgModule({
  declarations: [
    App,
    LoginComponent,
    HomeComponent,
    HeaderComponent,
    PerfilComponent,
    SubordinadosComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    FormsModule,
  ],
  providers: [
    ServiceEmpleados,
    ServiceAuth,
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }
