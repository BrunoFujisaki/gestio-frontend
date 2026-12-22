import { useEffect, useState } from 'react'

const nonEditableInputTypes = new Set([
  'button',
  'checkbox',
  'radio',
  'submit',
  'reset',
  'range',
  'color',
  'file',
])

function isEditable(element: Element | null): boolean {
  if (element instanceof HTMLInputElement) {
    return !nonEditableInputTypes.has(element.type)
  }
  if (element instanceof HTMLTextAreaElement || element instanceof HTMLSelectElement) {
    return true
  }
  return element instanceof HTMLElement && element.isContentEditable
}

export function useEditableFocus(): boolean {
  const [editing, setEditing] = useState(() => isEditable(document.activeElement))

  useEffect(() => {
    let frame = 0

    const handleFocusIn = () => {
      cancelAnimationFrame(frame)
      setEditing(isEditable(document.activeElement))
    }

    const handleFocusOut = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setEditing(isEditable(document.activeElement)))
    }

    document.addEventListener('focusin', handleFocusIn)
    document.addEventListener('focusout', handleFocusOut)

    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('focusin', handleFocusIn)
      document.removeEventListener('focusout', handleFocusOut)
    }
  }, [])

  return editing
}
