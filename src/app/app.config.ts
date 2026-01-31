import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { en_US, provideNzI18n } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { provideNzIcons } from 'ng-zorro-antd/icon';
import {
  CloudUploadOutline,
  PlusOutline,
  CloseOutline,
  DownloadOutline,
  DeleteOutline,
  UpOutline,
  BarsOutline,
  DownOutline,
  CheckCircleOutline,
  CloseCircleOutline,
  ExpandOutline,
  HistoryOutline,
  ArrowLeftOutline,
} from '@ant-design/icons-angular/icons';

registerLocaleData(en);

const icons = [
  CloudUploadOutline,
  PlusOutline,
  CloseOutline,
  DownloadOutline,
  DeleteOutline,
  UpOutline,
  BarsOutline,
  DownOutline,
  CheckCircleOutline,
  CloseCircleOutline,
  ExpandOutline,
  HistoryOutline,
  ArrowLeftOutline,
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideNzI18n(en_US),
    provideNzIcons(icons),
  ],
};
