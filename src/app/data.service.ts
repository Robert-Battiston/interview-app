import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

export interface Deduction { icon: string; label: string; amount: number; }
export interface ItemRow { name: string; description: string; group: string; qty: number; rate: number | null; }
export interface EmployeeData {
  id: string; name: string; role: string;
  nav: string[];
  summary: { totalEarnings: number; totalDeductions: number; netTotal: number; };
  deductions: Deduction[];
  filters: string[];
  items: ItemRow[];
}

@Injectable({ providedIn: 'root' })
export class DataService {
  constructor(private http: HttpClient) {}
  getEmployee() {
    return this.http.get<{ employee: EmployeeData }>('assets/employee.json')
      .pipe(map(r => r.employee));
  }
}
