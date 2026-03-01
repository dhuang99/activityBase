import { EnvironmentProviders } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';


/**
 * Centralized router providers for the application.
 * Export the EnvironmentProviders returned by `provideRouter` so callers
 * can include it directly in an `ApplicationConfig.providers` array.
 */
export const routerProviders: EnvironmentProviders = provideRouter(routes);
