import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MessageService } from 'primeng/api';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { LogService } from '../services/log.service';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  const messageService = inject(MessageService);
  const logService = inject(LogService);

  const authReq = req.clone({
    setHeaders: {
      'X-API-Key': 'kanban-pge-2026'
    }
  });

  return next(authReq).pipe(
    catchError((error) => {
      let errorMsg = 'Ocorreu um erro inesperado.';
      
      if (error.error instanceof ErrorEvent) {
        errorMsg = `Erro na rede: ${error.error.message}`;
      } else {
        errorMsg = `Erro do servidor HTTP ${error.status}: ${error.message}`;
      }

      logService.error(errorMsg, error);
      
      messageService.add({
        severity: 'error',
        summary: 'Erro na API',
        detail: errorMsg,
        life: 5000
      });

      return throwError(() => new Error(errorMsg));
    })
  );
};
