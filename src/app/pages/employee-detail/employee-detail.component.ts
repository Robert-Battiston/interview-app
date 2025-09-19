import { Component, computed, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { DataService, EmployeeData, ItemRow } from '../../data.service';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './employee-detail.component.html',
  styleUrls: ['./employee-detail.component.scss'],
})
export class EmployeeDetailComponent {
  loading = signal(true);
  query = signal('');
  employee = signal<EmployeeData | null>(null);

  filteredItems = computed<ItemRow[]>(() => {
    const q = this.query().trim().toLowerCase();
    const list = this.employee()?.items ?? [];
    return q ? list.filter(r =>
      r.name.toLowerCase().includes(q) ||
      (r.description ?? '').toLowerCase().includes(q) ||
      r.group.toLowerCase().includes(q)
    ) : list;
  });

  constructor(private data: DataService) {
    this.data.getEmployee().subscribe({
      next: (emp) => { this.employee.set(emp); this.loading.set(false); },
      error: () => { this.loading.set(false); }
    });
  }

  trackByName = (_: number, row: ItemRow) => row.name;

  onHomeClick(): void {
    console.log('Home clicked');
  }

  onNavClick(item: string): void {
    console.log('Nav clicked:', item);
  }

  onActionClick(i: number): void {
  console.log('Right-sidenav action clicked:', i + 1);}
}
