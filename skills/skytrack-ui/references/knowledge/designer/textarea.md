# Textarea

## Usage

Use Textarea when a person needs to write a message, note, or description across multiple lines.
Use it when the expected response is more than a few words or may span multiple lines. Use Input
for short, single-line values. If the response must match a known option, use a selection control
instead of asking people to type it.

## Behavior

The control accepts multiple lines and can grow vertically when resized. Keep the resize handle
available unless the surrounding layout gives a clear reason to lock the height. If the field has
a fixed height, let its content scroll vertically. A character or word counter is useful only
when there is a real limit to manage; show the current and allowed amount, enforce the limit, and
explain what happens when it is reached.

## Layout

Use a sensible minimum height and allow vertical resizing when content may exceed the initial
space. Set the width to fit the expected response and align it with the form grid; avoid very wide
fields when the information is short. Keep helper text and errors close to the field.

## Accessibility

Give the textarea a persistent visible label; do not rely on placeholder text as its label.
Show disabled and invalid states with native attributes. Use read-only when people need to focus,
select, or review a value without changing it; reserve disabled for unavailable controls. Connect
validation messages using `aria-describedby`, and explain how to fix an error.

## Content

Use concise sentence-case labels without a trailing colon. Add helper text when people need a
format or other input guidance. Use a placeholder only for a helpful example; do not put required
instructions there because it disappears after typing. Mark required or optional fields
consistently across the form.

Adapted from [Carbon Text area guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines#text-area).
