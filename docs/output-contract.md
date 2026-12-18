# Output contract

The output package is the boundary between the source material and the review app.

`sourceNotes` preserves the source ids and original notes used by screen references. A screen's `sources` array must reference ids present in `sourceNotes`.

## Screen

Each screen has one stable id. `prd`, `spec`, `changes`, and `acceptance` are always present so the UI can render the same tabs for every screen.

## Prototype target

`prototypeTargets` maps a document item to a real preview selector. A proposed interaction with no preview element has `proposedOnly: true` and no selector.

## State link

`stateLinks` connects a source screen to a destination screen and optional target label. The app renders these as local review links. They do not perform a business transition.
