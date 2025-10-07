import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { AuthInterceptor } from './app/services/auth-interceptor.service';

document.documentElement.classList.remove('dark');

bootstrapApplication(AppComponent, {
  ...appConfig,  // on garde la config existante
  providers: [
    ...(appConfig.providers || []), // on garde les anciens providers
     provideHttpClient(withInterceptorsFromDi()),
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }             // on ajoute HttpClient
  ]
})
.catch((err) => console.error(err));



