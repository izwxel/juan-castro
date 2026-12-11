import { Injectable, signal } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { addDoc, collection, getDocs, getFirestore, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { firebaseConfig } from '../firebase.config';
import { Project, PROJECTS, Testimonial, TESTIMONIALS } from '../data/profile';

export interface ContactMessage { name: string; email: string; message: string }

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  // Si no pegaste tu configuración de Firebase, se usan los datos locales.
  private readonly db = firebaseConfig.apiKey.startsWith('TU_')
    ? null
    : getFirestore(initializeApp(firebaseConfig));

  readonly projects = signal<Project[]>(PROJECTS);
  readonly testimonials = signal<Testimonial[]>(TESTIMONIALS);

  constructor() {
    void this.load();
  }

  private async load(): Promise<void> {
    if (!this.db) return;
    try {
      const projects = await this.read<Project>('projects');
      if (projects.length) this.projects.set(projects);
      const testimonials = await this.read<Testimonial>('testimonials');
      if (testimonials.length) this.testimonials.set(testimonials);
    } catch (err) {
      console.warn('No se pudo leer Firestore; se muestran los datos locales.', err);
    }
  }

  private async read<T>(name: string): Promise<T[]> {
    const snap = await getDocs(query(collection(this.db!, name), orderBy('order')));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
  }

  async sendMessage(msg: ContactMessage): Promise<void> {
    if (!this.db) throw new Error('Firebase sin configurar');
    await addDoc(collection(this.db, 'messages'), { ...msg, createdAt: serverTimestamp() });
  }
}
