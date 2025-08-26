import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { provideHttpClient } from '@angular/common/http'; // Import provideHttpClient if you need HttpClient in services

// This is where you configure global providers.
// Services can be provided here, or in their component's `providers` array,
// or often via `providedIn: 'root'` in the service itself for tree-shakable singletons.
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes), // Provides routing capabilities
    // provideHttpClient(), // Uncomment if your services need HttpClient for API calls
    // You can also provide services here if they are not providedIn: 'root'
    // { provide: UserService, useClass: UserService }
  ]
}).catch(err => console.error(err));