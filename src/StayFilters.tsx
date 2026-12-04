import { useState } from 'react'
import {
  Button,
  Dialog,
  DialogTrigger,
  Heading,
  Modal,
  ModalOverlay,
} from 'react-aria-components'
import { useSearchParams } from 'react-router-dom'
import { bedroomChoices, money, type Stay } from './catalog'
import { Icon } from './components'
import { SelectField } from './Fields'
import app from './App.module.css'
import s from './StayFilters.module.css'

const singleFilters = ['tipo', 'habitaciones', 'precio', 'puntaje'] as const
type SingleFilter = (typeof singleFilters)[number]

const prices = [85000, 105000, 125000].map((price) => ({
  value: String(price),
  label: 'Hasta ' + money(price),
}))
const ratings = [
  { value: '9', label: '9 o más' },
  { value: '9.5', label: '9,5 o más' },
]
const services = ['Wi-Fi', 'Cocina', 'Desayuno', 'Estacionamiento']
const sortChoices = [
  { value: '', label: 'Popularidad' },
  { value: 'precio', label: 'Menor precio' },
  { value: 'precio-desc', label: 'Mayor precio' },
  { value: 'puntaje', label: 'Mejor calificación' },
  { value: 'puntaje-asc', label: 'Menor calificación' },
]

function setOption(params: URLSearchParams, name: string, value: string) {
  const next = new URLSearchParams(params)
  if (value) next.set(name, value)
  else next.delete(name)
  return next
}

function FilterChoices({ name, label, choices, value, onChange }: {
  name: SingleFilter
  label: string
  choices: { value: string; label: string }[]
  value: string
  onChange: (name: SingleFilter, value: string) => void
}) {
  return (
    <fieldset className={s.group}>
      <legend>{label}</legend>
      <div className={s.choices}>
        {[{ value: '', label: 'Cualquiera' }, ...choices].map((choice) => (
          <label className={s.choice} key={choice.value}>
            <input
              type="radio"
              name={name}
              value={choice.value}
              checked={choice.value === value}
              onChange={() => onChange(name, choice.value)}
            />
            <span>{choice.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function FilterForm({ params, candidates, countResults, onApply, onClose }: {
  params: URLSearchParams
  candidates: Stay[]
  countResults: (params: URLSearchParams) => number
  onApply: (params: URLSearchParams) => void
  onClose: () => void
}) {
  const [draft, setDraft] = useState(() => new URLSearchParams(params))
  const count = countResults(draft)
  const types = [...new Set(candidates.map((stay) => stay.kind))]
  const selectedServices = draft.getAll('servicio')

  function choose(name: SingleFilter, value: string) {
    setDraft((current) => setOption(current, name, value))
  }

  function toggleService(service: string) {
    setDraft((current) => {
      const next = new URLSearchParams(current)
      if (next.getAll('servicio').includes(service)) next.delete('servicio', service)
      else next.append('servicio', service)
      return next
    })
  }

  function clear() {
    setDraft((current) => {
      const next = new URLSearchParams(current)
      for (const key of [...singleFilters, 'servicio']) next.delete(key)
      return next
    })
  }

  return (
    <form
      className={s.form}
      onSubmit={(event) => {
        event.preventDefault()
        onApply(draft)
      }}
    >
      <div className={s.heading}>
        <div>
          <Icon name="tune" />
          <Heading slot="title">Filtros</Heading>
        </div>
        <Button className={s.close} aria-label="Cerrar filtros" onPress={onClose}>
          <Icon name="close" />
        </Button>
      </div>
      <div className={s.body}>
        <FilterChoices
          name="tipo"
          label="Tipo de alojamiento"
          choices={types.map((type) => ({ value: type, label: type }))}
          value={draft.get('tipo') || ''}
          onChange={choose}
        />
        <FilterChoices
          name="habitaciones"
          label="Habitaciones mínimas"
          choices={bedroomChoices}
          value={draft.get('habitaciones') || ''}
          onChange={choose}
        />
        <FilterChoices
          name="precio"
          label="Precio máximo por noche"
          choices={prices}
          value={draft.get('precio') || ''}
          onChange={choose}
        />
        <FilterChoices
          name="puntaje"
          label="Calificación mínima"
          choices={ratings}
          value={draft.get('puntaje') || ''}
          onChange={choose}
        />
        <fieldset className={s.group}>
          <legend>Servicios</legend>
          <div className={s.choices}>
            {services.map((service) => (
              <label className={s.choice} key={service}>
                <input
                  type="checkbox"
                  checked={selectedServices.includes(service)}
                  onChange={() => toggleService(service)}
                />
                <span>{service}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className={s.actions}>
        <button className={app.secondary} type="button" onClick={clear}>
          Limpiar filtros
        </button>
        <button className={app.primary} type="submit">
          <span aria-live="polite">
            Ver {count} {count === 1 ? 'alojamiento' : 'alojamientos'}
          </span>
        </button>
      </div>
    </form>
  )
}

export function StayFilters({ candidates, countResults }: {
  candidates: Stay[]
  countResults: (params: URLSearchParams) => number
}) {
  const [params, setParams] = useSearchParams()
  const active =
    singleFilters.filter((name) => params.get(name)).length +
    params.getAll('servicio').length

  function update(next: URLSearchParams) {
    if (next.toString() === params.toString()) return
    setParams(next, { replace: true, preventScrollReset: true })
  }

  return (
    <div className={s.toolbar} role="group" aria-label="Filtros y orden">
      <DialogTrigger>
        <Button className={`${app.secondary} ${s.trigger}`}>
          <Icon name="tune" />
          Filtros
          {active > 0 && <span className={s.count}>{active}</span>}
        </Button>
        <ModalOverlay className={s.overlay} isDismissable>
          <Modal className={s.modal}>
            <Dialog className={s.dialog}>
              {({ close }) => (
                <FilterForm
                  params={params}
                  candidates={candidates}
                  countResults={countResults}
                  onClose={close}
                  onApply={(next) => {
                    update(next)
                    close()
                  }}
                />
              )}
            </Dialog>
          </Modal>
        </ModalOverlay>
      </DialogTrigger>
      <SelectField
        label="Ordenar por"
        value={params.get('orden') || ''}
        onChange={(value) => update(setOption(params, 'orden', value))}
        choices={sortChoices}
      />
    </div>
  )
}
