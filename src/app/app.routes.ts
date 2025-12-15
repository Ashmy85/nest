import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { About } from './pages/about/about';
import { Service } from './pages/service/service';
import { Cyber } from './pages/cyber/cyber';
import { Cloud } from './pages/cloud/cloud';
import { Data } from './pages/data/data';
import { Devops } from './pages/devops/devops';
import { Gis } from './pages/gis/gis';

export const routes: Routes = [
  
  { path: 'home', component: Home },
  { path: 'ContactUs', component: Contact},
  { path: 'AboutUs', component: About },
  { path: 'Service', component: Service},
  { path: 'cloud', component: Cloud },
  { path: 'cyber', component: Cyber },
  { path: 'data', component: Data },
  { path: 'devops', component: Devops },
  { path: 'gis', component: Gis },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }