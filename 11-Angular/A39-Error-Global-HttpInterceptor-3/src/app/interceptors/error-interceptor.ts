// src/app/interceptors/error-interceptor.ts
import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse
} from '@angular/common/http';

import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError(function(error: HttpErrorResponse) {
        var errorMessage = '';

        if (error.error instanceof ErrorEvent) {
          errorMessage = 'Client-side error: ' + error.error.message;
        } else {
          errorMessage = 'Server error code: ' + error.status + '\nMessage: ' + error.message;
        }

        alert(errorMessage);

        return throwError(function() {
          return new Error(errorMessage);
        });
      })
    );
  }
}
