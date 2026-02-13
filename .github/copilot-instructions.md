# Angular 20 Practice Project

This is a practice project for learning Angular 20 with NgRx Store 20 and AG Grid Enterprise.

## Project Setup Status

- [x] Create copilot-instructions.md file
- [x] Scaffold Angular 20 project
- [x] Install dependencies (Angular 20, @ngrx/store 20, ag-grid-enterprise)
- [x] Configure NgRx Store
- [x] Add AG Grid Enterprise setup
- [x] Create sample components
- [x] Build verification successful

## Libraries and Versions
- Angular: 20.3.16
- @ngrx/store: 20.x
- @ngrx/store-devtools: 20.x
- @ngrx/effects: 20.x
- ag-grid-angular: Latest
- ag-grid-enterprise: Latest

## Getting Started

To run the application:

```bash
npm start
# or
ng serve
```

Then navigate to `http://localhost:4200/`

## Project Structure

- `/src/app/store` - NgRx store configuration (state, actions, reducers, selectors)
- `/src/app/components/users-grid` - Main demo component with AG Grid
- Configuration files include NgRx DevTools for debugging

## Important Notes

- AG Grid Enterprise requires a license key for production. Add it in `users-grid.component.ts`
- Redux DevTools browser extension recommended for NgRx debugging
- Bundle size limits have been adjusted for development purposes
