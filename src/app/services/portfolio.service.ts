import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  private projects: Project[] = [
    {
      id: 1,
      title: 'Chatbot',
      description: 'Interfaz de chat que simula conversación humana mediante inteligencia artificial.',
      longDescription: 'Desarrollo de un chatbot interactivo con una interfaz moderna y limpia. El sistema procesa las entradas del usuario y genera respuestas coherentes simulando una conversación natural. Se implementó con un diseño responsive y animaciones fluidas para mejorar la experiencia de usuario. El backend gestiona el flujo de conversación y almacena el historial de mensajes.',
      image: 'Chatbot.jpg',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
      date: new Date('2025-01-15'),
    },
    {
      id: 2,
      title: 'La Tierra',
      description: 'Periódico digital sobre noticias mundiales con diseño responsive.',
      longDescription: 'Portal de noticias digitales con diseño editorial profesional. Incluye categorías temáticas, sistema de búsqueda y una maquetación responsive que se adapta a cualquier dispositivo. La estructura del contenido está optimizada para la lectura con tipografías cuidadas, jerarquía visual clara y carga rápida de imágenes. Se priorizó la accesibilidad y el SEO.',
      image: 'La Tierra.jpg',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
      date: new Date('2025-03-20'),
    },
    {
      id: 3,
      title: 'Help Your Finances',
      description: 'Aplicación para presupuestos y seguimiento de finanzas personales.',
      longDescription: 'Aplicación web completa para la gestión de finanzas personales. Permite crear presupuestos mensuales, categorizar gastos e ingresos, y visualizar estadísticas de ahorro. El sistema incluye gráficos interactivos, alertas de presupuesto y exportación de datos. El backend maneja la persistencia de datos con MySQL y expone una API REST segura.',
      image: 'Entorno.jpg',
      technologies: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'MySQL'],
      date: new Date('2025-06-10'),
    },
  ];

  getProjects(): Project[] {
    return this.projects;
  }

  getProjectById(id: number): Project | undefined {
    return this.projects.find((p) => p.id === id);
  }
}
