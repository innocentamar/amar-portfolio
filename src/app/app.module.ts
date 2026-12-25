import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';
import { NavComponent } from './pages/nav/nav.component';
import { AboutComponent } from './pages/about/about.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ContactComponent } from './pages/contact/contact.component';
import { FooterComponent } from './pages/footer/footer.component';
import { SkillsComponent } from './pages/skills/skills.component';
import { ExperienceComponent } from './pages/experience/experience.component';
import { JobMatcherComponent } from './pages/job-matcher/job-matcher.component';
import { ScrollRevealDirective } from './directives/scroll-reveal.directive';
import { Tilt3dDirective } from './directives/tilt3d.directive';
import { CustomCursorComponent } from './components/custom-cursor/custom-cursor.component';
import { ArchitectureFlowComponent } from './components/architecture-flow/architecture-flow.component';
import { TelemetryDrawerComponent } from './components/telemetry-drawer/telemetry-drawer.component';
import { Hero3dCanvasComponent } from './components/hero-3d-canvas/hero-3d-canvas.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    NavComponent,
    AboutComponent,
    ProjectsComponent,
    ContactComponent,
    FooterComponent,
    SkillsComponent,
    ExperienceComponent,
    JobMatcherComponent,
    ScrollRevealDirective,
    Tilt3dDirective,
    CustomCursorComponent,
    ArchitectureFlowComponent,
    TelemetryDrawerComponent,
    Hero3dCanvasComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot({
      positionClass: 'toast-top-right',
      timeOut: 3000,
      preventDuplicates: true
    })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
