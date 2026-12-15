import { packages, packageComparison } from '@/lib/content';
import SectionHead from './SectionHead';
import Icon from './Icon';

// Tabla comparativa de paquetes.
export default function PackageCompare() {
  return (
    <section className="section section--gray">
      <div className="container">
        <SectionHead label="Comparativa" title="Qué incluye cada paquete" />
        <div className="compare">
          <table>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Característica</span>
                </th>
                {packages.map((p) => (
                  <th key={p.name} scope="col" className={p.featured ? 'is-featured' : ''}>
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {packageComparison.map((row) => (
                <tr key={row.feature}>
                  <th scope="row">{row.feature}</th>
                  {row.values.map((v, i) => (
                    <td key={i} className={packages[i].featured ? 'is-featured' : ''}>
                      {v ? (
                        <span className="compare__yes">
                          <Icon name="check" size={16} />
                          <span className="sr-only">Incluido</span>
                        </span>
                      ) : (
                        <span className="compare__no" aria-label="No incluido">
                          —
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
