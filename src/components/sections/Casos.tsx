'use client'
import { useReveal } from '@/hooks/useReveal'

type Caso = {
  label: string
  title: string
  antes: string
  desc: string
  url?: string
  imgUrl?: string
  feat: boolean
}

const CASOS: Caso[] = [
  {
    label: 'Construcción vial',
    title: 'VIALVATO',
    antes: 'La administración vivía en planillas y papeles, con la información repartida en distintos lugares.',
    desc: 'VialApp, su sistema web de gestión administrativa, construido por módulos: acceso con Google por usuario y rol, proveedores, facturas, pagos y alertas de vencimiento. Cada etapa se pone en uso apenas está lista, y el sistema crece a medida que el negocio lo necesita.',
    imgUrl: '/vialvato.jpg',
    feat: true,
  },
  {
    label: 'Estudio jurídico',
    title: 'Ortiz Alejandre Abogados',
    antes: 'Sin presencia digital. Los clientes llegaban solo por recomendación y no había forma de contacto directo.',
    desc: 'Sitio institucional con arquitectura clara, carga menor a 1 segundo y formulario de contacto seguro. Hoy recibe consultas diarias desde Google.',
    url: 'https://www.ortizalejandre.com',
    imgUrl: 'https://api.microlink.io/?url=https://claudio-ortiz-abogado.vercel.app/&screenshot=true&meta=false&embed=screenshot.url',
    feat: false,
  },
  {
    label: 'Gimnasio boutique',
    title: 'OverGym',
    antes: 'Gestión manual en planillas. Reservas por WhatsApp, pagos en efectivo y cero visibilidad del negocio en tiempo real.',
    desc: 'App de gestión con reservas, pagos y panel en tiempo real. La operación pasó de planillas manuales a un sistema digital completo en pocas semanas.',
    imgUrl: '/gym.jpg',
    feat: false,
  },
]

export function Casos() {
  useReveal()
  return (
    <section className="sec-pad" id="casos">
      <div className="eyebrow reveal">// resultados reales</div>
      <h2 className="sec-title reveal d1">Lo que construimos<br />existe y funciona.</h2>
      <div className="cases reveal d2">
        {CASOS.map((c) => (
          <div key={c.title} className={`cc ${c.feat ? 'feat' : ''}`}>
            {c.url && (
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="cc-site-btn">
                Ver sitio ↗
              </a>
            )}
            <div className="cc-lbl">{c.label}</div>
            <div className="cc-title">{c.title}</div>
            <div className="cc-antes">Antes — {c.antes}</div>
            <p className="cc-desc">{c.desc}</p>
            {c.imgUrl && (
              <div className="cc-img">
                <img src={c.imgUrl} alt={c.title} loading="lazy" />
                <div className="cc-img-fade" />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
