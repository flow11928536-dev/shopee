export const dynamic = 'force-static'
export const revalidate = 3600

import { getAllProducts } from '@/data/products'

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

export async function GET() {
  const SITE = 'https://www.lojademoveismarilia.com.br'
  const uniqueProducts = Array.from(
    new Map(getAllProducts().map(p => [p.slug, p])).values()
  )

  const items = uniqueProducts
    .flatMap((p) => {
      const price = Number(String(p.price).replace(',', '.'))

      // Nunca inventar preco no feed: produtos sem preco confirmado
      // ficam fora do catalogo ate o valor real ser cadastrado.
      if (!Number.isFinite(price) || price <= 0) return []

      let rawImage = (p as any).imageFile || (p as any).displayImage || ''
      let image = rawImage
      if (image && !image.startsWith('http')) {
        image = `${SITE}${image.startsWith('/') ? '' : '/'}${image}`
      }
      if (!image) return []

      const desc = String((p as any).seoDescription || p.name).substring(0, 4000)
      // Meta rejeita retailer_id com mais de 100 caracteres.
      const retailerId = p.slug.slice(0, 100)

      return [`
    <item>
      <g:id>${escapeXml(retailerId)}</g:id>
      <g:title><![CDATA[${p.name}]]></g:title>
      <g:description><![CDATA[${desc}]]></g:description>
      <g:link>${escapeXml(`${SITE}/produto/${p.slug}`)}</g:link>
      <g:image_link>${escapeXml(encodeURI(image))}</g:image_link>
      <g:brand>${escapeXml(String((p as any).marca || 'Loja de Móveis Marília'))}</g:brand>
      <g:condition>new</g:condition>
      <g:availability>in stock</g:availability>
      <g:price>${price.toFixed(2)} BRL</g:price>
      <g:quantity>10</g:quantity>
    </item>`]
    })
    .join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
    <channel>
      <title>Loja de Móveis Marília</title>
      <link>${SITE}</link>
      <description>Catálogo</description>
      ${items}
    </channel>
  </rss>`

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
