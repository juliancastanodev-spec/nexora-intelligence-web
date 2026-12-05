'use client'
import Image from 'next/image'
import { useReveal } from '@/hooks/useReveal'

const SERVICES = [
  {
    name: 'Sistemas de gestión',
    desc: 'Proveedores, pagos, cobranzas y reportes en un sistema web a medida.',
    img: '/desarrollo.png',
    imgAlt: 'Sistemas de gestión a medida',
    href: '/servicios/desarrollo-digital',
  },
  {
    name: 'Automatización y reportes',
    desc: 'Tareas repetitivas en piloto automático y tus datos listos sin que nadie los arme.',
    img: '/automatizacion.png',
    imgAlt: 'Automatización de procesos y reportes',
    href: '/servicios/automatizacion',
  },
  {
    name: 'Bots de WhatsApp',
    desc: 'Tu negocio responde solo, las 24 horas.',
    img: '/bots.png',
    imgAlt: 'Bots de WhatsApp con IA',
    href: '/servicios/bots-con-ia',
  },
]

export function Servicios() {
  useReveal()
  return (
    <section className="sec-pad" id="servicios">
      <div className="eyebrow reveal">// lo que hacemos</div>
      <h2 className="sec-title reveal d1">¿Qué necesitás<br />para tu negocio?</h2>
      <div className="svcs-grid reveal d2">
        {SERVICES.map((s) => (
          <a key={s.name} href={s.href} className="svc-block">
            <div className="svc-block-img">
              <Image
                src={s.img}
                alt={s.imgAlt}
                fill
                style={{ objectFit: 'cover' }}
              />
              <div className="svc-block-overlay" />
            </div>
            <div className="svc-block-content">
              <div className="svc-block-name">{s.name}</div>
              <div className="svc-block-desc">{s.desc}</div>
              <div className="svc-block-arrow">Ver más →</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
