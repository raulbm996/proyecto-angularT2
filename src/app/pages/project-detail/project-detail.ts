import { Component, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, DatePipe, UpperCasePipe],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetail {
  private route = inject(ActivatedRoute);
  private portfolioService = inject(PortfolioService);

  projectId = signal(Number(this.route.snapshot.paramMap.get('id')));
  project = computed(() => this.portfolioService.getProjectById(this.projectId()));
}
