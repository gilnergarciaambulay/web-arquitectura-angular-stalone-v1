import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { authInterceptor } from "../interceptors/auth.interceptor";


export const CORE_CONFIG = [
  provideHttpClient(withInterceptors([authInterceptor])),
];
 