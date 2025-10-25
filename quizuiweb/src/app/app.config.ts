import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { appRoutes } from './app.routes';

import { provideNzIcons } from 'ng-zorro-antd/icon';
import { HomeOutline, UserOutline, QuestionCircleOutline, ClockCircleOutline } from '@ant-design/icons-angular/icons';

import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzAlertModule } from 'ng-zorro-antd/alert';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(appRoutes),
    provideHttpClient(),
    provideNzIcons([HomeOutline, UserOutline, QuestionCircleOutline, ClockCircleOutline]),
    importProvidersFrom(
      NzBreadCrumbModule,
      NzLayoutModule,
      NzAlertModule
    )
  ]
};
