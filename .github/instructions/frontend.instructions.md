---
applyTo: "CerealFrontend/**"
---

# Product purpose

The frontend is a simple presentation of the cereal catalogue provided by
`CerealBackend`. Its purpose is to let people inspect cereal and nutrition
values stored in the database.

# MVP experience

- Make a readable, accessible table the primary view. Use one row per cereal
  and show the available product and nutrition values, including name,
  manufacturer, hot/cold type, calories, protein, fat, sodium, fiber,
  carbohydrates, sugars, potassium, vitamins, shelf, weight, cups, and rating.
- Provide straightforward controls to retrieve the catalogue and sort or
  filter its rows. Prefer an explicit action (such as an Apply button) when
  criteria should be sent to the backend.
- Show clear loading, empty, and error states. Do not silently substitute
  sample data or make a failed request look successful.
- Keep the visual design minimal and focused on the data. Do not add a
  promotional landing page, dashboard, charts, or product-card catalogue
  unless requested.

# Data and feature boundaries

- Keep the typed cereal model, backend request code, table, and table controls
  in distinct, small concepts. Follow the existing React + TypeScript + Vite
  setup; avoid unnecessary layers or dependencies.
- Use this lightweight feature-based structure as the frontend grows:

  ```text
  CerealFrontend/
    src/
      features/
        cereals/
          api/                    # Typed requests to CerealBackend
          components/             # Cereal table and its filter/sort controls
          types.ts                # Cereal product and query types
      App.tsx                      # Compose the catalogue page
      App.css                      # App-level layout and component styles
      index.css                    # Global styles
      main.tsx                     # React/Vite entry point
  ```

- Keep cereal-specific behavior inside `features/cereals`. Do not add generic
  `services`, `hooks`, or shared-component layers until there is concrete
  reuse or complexity that warrants them.
- Use the backend contract as the source of truth. The current backend exposes
  `GET /api/CerealProduct` for the catalogue and does not currently define
  filtering, sorting, create, delete, or authorization contracts.
- Do not invent query parameters, mutation endpoints, or user roles. If
  backend-side filtering/sorting is not supported, either perform clearly
  client-side sorting/filtering over the retrieved catalogue or identify the
  backend change needed before wiring server-side controls.
- Designated users are intended to be able to add and delete products when
  the backend provides the corresponding endpoints and authorization. Do not
  present nonfunctional or client-only add/delete actions as completed
  behavior; treat those operations as dependent on the backend contract.
