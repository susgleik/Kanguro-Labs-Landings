import { Logo, LogoMark } from './Logo'
import { Roo } from './Roo'
import { JumpArc } from './JumpArc'
import { JumpText } from './JumpText'
import { OutbackScene } from './OutbackScene'
import { Marquee } from './Marquee'
import { PhoneMock } from './PhoneMock'
import { AssetSlot } from './AssetSlot'

const swatches = [
  ['--void', '#0C0A09'], ['--earth', '#1C1512'], ['--outback', '#FF5A1F'], ['--ochre', '#F2A43A'],
  ['--bone', '#F3EDE2'], ['--volt', '#D4FF3A'], ['--dust', '#8A7F76'],
  ['--night', '#0B1530'], ['--night-2', '#1B2A5C'], ['--signal', '#4FC3D9'],
]

export function BrandKit() {
  return (
    <div style={{ background: 'var(--void)', color: 'var(--bone)', minHeight: '100vh' }}>
      <section style={{ position: 'relative', minHeight: 'min(88vh, 760px)', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <OutbackScene />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <Logo />
          <div style={{ margin: '32px 0 12px', fontSize: 'clamp(2.6rem, 9vw, 6.5rem)' }}>
            <JumpText text="Software que salta más lejos" />
          </div>
          <div style={{ maxWidth: 520, color: 'var(--outback)' }}><JumpArc /></div>
          <a className="btn btn--outback" href="#kit">Ver kit</a>{' '}
          <a className="btn btn--ghost" href="#kit">Secundario</a>
          <p style={{ marginTop: 24, color: 'var(--dust)' }}>Kit de marca PROVISIONAL · tagline por elegir</p>
        </div>
      </section>

      <Marquee items={['Consultoría', 'Software a medida', 'IA y automatización', 'Producto propio']} />

      <section id="kit" className="section">
        <div className="container" style={{ display: 'grid', gap: 56 }}>
          <div>
            <p className="eyebrow">Paleta</p>
            <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' }}>
              {swatches.map(([name, hex]) => (
                <div key={name} style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid #ffffff22' }}>
                  <div style={{ height: 70, background: `var(${name})` }} />
                  <div style={{ padding: '8px 10px', fontSize: 12 }}>{name}<br />{hex}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">Logo y silueta</p>
            <div style={{ display: 'flex', gap: 40, alignItems: 'center', flexWrap: 'wrap' }}>
              <LogoMark size={96} />
              <div style={{ width: 200, color: 'var(--outback)' }}><Roo /></div>
            </div>
          </div>

          <div>
            <p className="eyebrow">Maquetas TRAZO (mundo azul → amanecer)</p>
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              <PhoneMock screen="eta" />
              <PhoneMock screen="alert" />
              <PhoneMock screen="saldo" />
            </div>
          </div>

          <div>
            <p className="eyebrow">Slots para assets de Artlist (generar antes del 9-dic-2026)</p>
            <div style={{ display: 'grid', gap: 20, gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
              <AssetSlot label="Hero · video loop" prompt="Outback al amanecer, polvo en el aire, cámara baja, movimiento lento; sin texto ni marcas." />
              <AssetSlot label="Silueta de canguro" prompt="Silueta de canguro saltando a contraluz, sol naranja; sin texto." ratio="4 / 3" />
              <AssetSlot label="TRAZO · madrugada" prompt="Parada de bus vacía a las 5 a.m., azul frío; sin logos reales." ratio="3 / 4" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
