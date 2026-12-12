import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const document = JSON.parse(
  fs.readFileSync(path.join(root, 'src/workbench/data/component-specs/component-specs.generated.json'), 'utf8')
)

function part(componentId, partName) {
  const found = document.components[componentId].parts.find((entry) => entry.name === partName)
  assert.ok(found, `missing generated part ${componentId}/${partName}`)
  return found
}

function generatedProp(generatedPart, name) {
  const found = generatedPart.props.find((entry) => entry.name === name)
  assert.ok(found, `missing generated prop ${generatedPart.name}.${name}`)
  return found
}

test('toast close and action defaults follow the source render fallbacks', () => {
  const close = part('toast', 'ToastClose')
  assert.equal(generatedProp(close, 'variant').default, 'outline')

  const closeSize = generatedProp(close, 'size')
  assert.equal(closeSize.default, null)
  assert.match(closeSize.description, /icon-sm/)
  assert.match(closeSize.description, /`sm`/)
  assert.match(closeSize.description, /labelled/)
  assert.equal(close.axisCandidates.find((entry) => entry.name === 'size').default, null)

  const action = part('toast', 'ToastAction')
  assert.equal(generatedProp(action, 'variant').default, 'outline')
  assert.equal(generatedProp(action, 'size').default, 'sm')
})

test('dialog and drawer close variants resolve to outline without changing size', () => {
  for (const [componentId, partName] of [
    ['dialog', 'DialogClose'],
    ['drawer', 'DrawerClose']
  ]) {
    const close = part(componentId, partName)
    assert.equal(generatedProp(close, 'variant').default, 'outline')
    assert.equal(generatedProp(close, 'size').default, 'default')
  }
})

test('select positioner exposes only its own destructured defaults', () => {
  const positioner = part('select', 'SelectPositioner')
  assert.deepEqual(
    positioner.props.map((entry) => entry.name),
    ['side', 'align', 'sideOffset', 'alignItemWithTrigger']
  )
  assert.deepEqual(
    positioner.props.map((entry) => entry.default),
    ['bottom', 'start', '4', 'false']
  )
  assert.deepEqual(
    positioner.props.map((entry) => entry.type),
    ['string', 'string', 'number', 'boolean']
  )
  assert.ok(positioner.props.every((entry) => entry.required === false))
})

test('date picker quoted keys are separate optional string props', () => {
  const picker = part('date-picker', 'DatePicker')
  const entries = picker.props.filter((entry) => ['id', 'aria-label', 'aria-labelledby'].includes(entry.name))
  assert.deepEqual(
    entries.map((entry) => entry.name),
    ['id', 'aria-label', 'aria-labelledby']
  )
  for (const entry of entries) {
    assert.equal(entry.type, 'string')
    assert.equal(entry.default, null)
    assert.equal(entry.required, false)
  }
  assert.doesNotMatch(generatedProp(picker, 'id').type, /aria-/)
})

test('tabs list emits one size record with the declared type', () => {
  const list = part('tabs', 'TabsList')
  const sizes = list.props.filter((entry) => entry.name === 'size')
  assert.equal(sizes.length, 1)
  assert.equal(sizes[0].type, 'TabsSize')
  assert.equal(sizes[0].default, 'default')
  assert.equal(sizes[0].required, false)
})

test('menu inset is a boolean variant prop', () => {
  const menuParts = document.components.menu.parts.filter((entry) => entry.props.some((prop) => prop.name === 'inset'))
  assert.equal(menuParts.length, 5)
  for (const menuPart of menuParts) {
    const inset = generatedProp(menuPart, 'inset')
    assert.equal(inset.type, 'boolean')
    assert.equal(inset.default, 'false')
    assert.equal(inset.required, false)
  }
})

test('no generated part repeats a prop name', () => {
  for (const [componentId, component] of Object.entries(document.components)) {
    for (const generatedPart of component.parts) {
      const names = generatedPart.props.map((entry) => entry.name)
      assert.equal(new Set(names).size, names.length, `${componentId}/${generatedPart.name} repeats a prop`)
    }
  }
})
