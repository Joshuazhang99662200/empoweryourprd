# Output contract

The output package is the boundary between the source material and the review app.

## Screen

Each screen has one stable id. `prd`, `spec`, `changes`, and `acceptance` are always present so the UI can render the same tabs for every screen.

## Prototype target

`prototypeTargets` maps a document item to a real preview selector. A proposed interaction with no preview element has `proposedOnly: true` and no selector.

## State link

`stateLinks` connects a state name to a screen id and optional target label. It is a review navigation aid. It does not perform a business transition.
