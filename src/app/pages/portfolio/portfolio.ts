import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../services/portfolio.service';
import { ProjectCard } from '../../components/project-card/project-card';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [ProjectCard],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
})
export class Portfolio {
  private portfolioService = inject(PortfolioService);
  projects = this.portfolioService.getProjects();

  onProjectSelected(project: Project): void {
    // Navigation handled by RouterLink in project card
  }
}
