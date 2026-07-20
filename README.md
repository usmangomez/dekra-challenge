# DekraUserCrud

This project was generated using [Angular CLI](https://github.com/angular/angular-cli), currently running on Angular 21.

## Users feature

The `users` library (`projects/users`) implements a full CRUD screen backed by `json-server` (`db.json`), state managed with `@ngrx/signals` (`UsersStore`).

- **List** — `users-list` loads the store on init and renders `table-user-list`, a Material table with `name`, `lastName`, `email`, `role` and an **Actions** column (edit/delete icon buttons per row).
- **Create / Edit** — `user-form-modal` is a single `MatDialog` component reused for both flows. Without dialog data it creates a user; when opened with `{ user }` data it prefills the form and updates that user instead.
- **Dynamic form** — `dynamic-form` is a reusable component that builds a Reactive Forms `FormGroup` from a `FormFieldConfig[]` array (name, label, type, validators, options), so new fields can be added without touching the form markup. Used by `user-form-modal`.
- **Delete** — the table's delete button opens a reusable `confirm-dialog` and only calls `UsersStore.remove()` if the user confirms.

Relevant paths:

```
projects/users/src/lib/
├── core/
│   ├── components/
│   │   ├── dynamic-form/       # schema-driven reactive form
│   │   └── confirm-dialog/     # generic yes/no confirmation dialog
│   ├── models/                 # User, FormFieldConfig
│   ├── services/                # Users (HTTP client)
│   └── store/                  # UsersStore (signals + entities)
└── modules/users-list/
    ├── users-list.*             # page: header + table
    └── components/
        ├── table-user-list/     # Material table with actions column
        └── user-form-modal/     # create/edit dialog
```

## Development server

The app talks to a `json-server` instance (`db.json`) for the users API, so both the Angular dev server and the API need to run together. Use:

```bash
npm run dev
```

This runs `json-server` (port `3000`) and `ng serve` (port `4200`) concurrently. Open `http://localhost:4200/` — the app will automatically reload whenever you modify any of the source files.

If you only need one of the two, they're also available separately:

```bash
npm run api    # json-server db.json --port 3000
npm start      # ng serve
```

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Claude Agent Use

Claude was used only to generate the mock database (`db.json`) and set up the `json-server` instance used as the API for local development.
