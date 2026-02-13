# Angular 20 Practice Project

This project demonstrates Angular 20 with NgRx Store 20 and AG Grid Enterprise integration. It's designed as a practice project for learning these technologies before applying them in production environments.

## Tech Stack

- **Angular**: 20.3.16
- **@ngrx/store**: 20.x
- **@ngrx/store-devtools**: 20.x  
- **@ngrx/effects**: 20.x
- **AG Grid Enterprise**: Latest compatible version
- **TypeScript**: Latest
- **SCSS**: For styling

## Features

- ✅ NgRx Store configuration with actions, reducers, and selectors
- ✅ AG Grid Enterprise integration with editable cells
- ✅ Sample users management grid
- ✅ CRUD operations through NgRx Store
- ✅ AG Grid features: sorting, filtering, pagination, cell editing

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── users-grid/         # Users grid component with AG Grid
│   ├── store/
│   │   ├── app.state.ts        # Application state interface
│   │   └── users/
│   │       ├── users.actions.ts    # NgRx actions
│   │       ├── users.reducer.ts    # NgRx reducer
│   │       └── users.selectors.ts  # NgRx selectors
│   ├── app.config.ts           # App configuration with store providers
│   └── app.ts                  # Root component
```

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`.

## AG Grid Enterprise License

**Note**: AG Grid Enterprise requires a license key for production use. Add your license key in [src/app/components/users-grid/users-grid.component.ts](src/app/components/users-grid/users-grid.component.ts):

```typescript
LicenseManager.setLicenseKey('YOUR_LICENSE_KEY');
```

## NgRx DevTools

This project includes NgRx Store DevTools for debugging. Install the Redux DevTools extension in your browser to inspect store actions and state changes.

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory.

## Code scaffolding

To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics, run:

```bash
ng generate --help
```

## Running unit tests

To execute unit tests, use:

```bash
ng test
```

## Additional Resources

- [Angular Documentation](https://angular.dev)
- [NgRx Documentation](https://ngrx.io)
- [AG Grid Documentation](https://www.ag-grid.com/angular-data-grid/)
- [Angular CLI Reference](https://angular.dev/tools/cli)
