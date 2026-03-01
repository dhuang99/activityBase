import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { routerProviders } from './router.module';

import { Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    routerProviders
  ]
};
