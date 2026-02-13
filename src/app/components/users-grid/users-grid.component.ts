import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AgGridAngular } from 'ag-grid-angular';
import { 
  ColDef, 
  GridReadyEvent, 
  GridOptions,
  ModuleRegistry,
  AllCommunityModule,
  themeQuartz,
  GridApi
} from 'ag-grid-community';
import { LicenseManager, CellSelectionModule } from 'ag-grid-enterprise';

import { User } from '../../store/app.state';
import { selectAllUsers } from '../../store/users/users.selectors';
import * as UsersActions from '../../store/users/users.actions';

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule, CellSelectionModule]);

// Register AG Grid Enterprise modules
// Note: Add your AG Grid Enterprise license key here
// LicenseManager.setLicenseKey('YOUR_LICENSE_KEY');

@Component({
  selector: 'app-users-grid',
  imports: [CommonModule, AgGridAngular],
  templateUrl: './users-grid.component.html',
  styleUrls: ['./users-grid.component.scss']
})
export class UsersGridComponent implements OnInit {
  users$: Observable<User[]>;
  private gridApi!: GridApi;

  columnDefs: ColDef[] = [
    { 
      field: 'id', 
      headerName: 'ID', 
      width: 100,
      filter: 'agNumberColumnFilter'
    },
    { 
      field: 'name', 
      headerName: 'Name', 
      filter: 'agTextColumnFilter',
      editable: true
    },
    { 
      field: 'email', 
      headerName: 'Email', 
      filter: 'agTextColumnFilter',
      editable: true
    },
    { 
      field: 'role', 
      headerName: 'Role', 
      filter: 'agTextColumnFilter',
      editable: true
    }
  ];

  defaultColDef: ColDef = {
    sortable: true,
    filter: true,
    resizable: true,
    floatingFilter: true
  };

  gridOptions: GridOptions = {
    theme: themeQuartz,
    pagination: true,
    paginationPageSize: 10,
    paginationPageSizeSelector: [10, 20, 50, 100],
    rowSelection: { mode: 'multiRow' },
    cellSelection: true,
    animateRows: true,
    onCellValueChanged: (event) => this.onCellValueChanged(event)
  };

  constructor(private store: Store) {
    // Create mutable copies of users to allow AG Grid inline editing
    this.users$ = this.store.select(selectAllUsers).pipe(
      map(users => users.map(user => ({ ...user })))
    );
  }

  ngOnInit(): void {
    // Load initial users data
    this.loadSampleData();
  }

  onGridReady(params: GridReadyEvent): void {
    this.gridApi = params.api;
    params.api.sizeColumnsToFit();
  }

  onCellValueChanged(event: any): void {
    const updatedUser: User = event.data;
    this.store.dispatch(UsersActions.updateUser({ user: updatedUser }));
  }

  addNewUser(): void {
    const newUser: User = {
      id: Date.now(),
      name: 'New User',
      email: 'newuser@example.com',
      role: 'User'
    };
    this.store.dispatch(UsersActions.addUser({ user: newUser }));
  }

  deleteSelectedRows(): void {
    const selectedRows = this.gridApi.getSelectedRows();
    selectedRows.forEach((user: User) => {
      this.store.dispatch(UsersActions.deleteUser({ id: user.id }));
    });
  }

  private loadSampleData(): void {
    const sampleUsers: User[] = [
      { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
      { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Manager' },
      { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'User' },
      { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'Developer' }
    ];
    this.store.dispatch(UsersActions.loadUsersSuccess({ users: sampleUsers }));
  }
}
