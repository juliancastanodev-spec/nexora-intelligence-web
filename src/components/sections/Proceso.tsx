'use client'
import { useReveal } from '@/hooks/useReveal'

const COMO_TRABAJAMOS = [
  'Antes de proponer cualquier solución, entendemos cómo funciona tu negocio y dónde perdés tiempo.',
  'Todo el desarrollo es transparente — tenés acceso al avance en tiempo real, sin cajas negras.',
  'No entregamos demos que nunca funcionan en producción. Lo que construimos está pensado para el mundo real.',
  'Al inicio del proyecto te enviamos una guía con requerimientos, revisiones y formas de trabajo claras.',
  'Trabajamos por etapas: cada parte se pone en uso apenas está lista, sin esperar a que esté todo terminado.',
  'Una vez finalizado, entregamos todo funcionando en el servidor final, completamente operativo.',
  'No desaparecemos cuando cobramos. Si algo falla o necesitás ajustar, estamos.',
]

export function Proceso() {
  useReveal()
  return (
    <section className="sec-pad proc-sec" id="proceso">
      <div className="eyebrow reveal">// cómo trabajamos</div>
      <h2 className="sec-title reveal d1">Cómo trabajamos.</h2>
      <div className="checklist reveal d2">
        {COMO_TRABAJAMOS.map((item, i) => (
          <div key={i} className="checklist-item">
            <div className="checklist-icon">✓</div>
            <p className="checklist-text">{item}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
