import ContentPage, { find, params } from '@/components/ContentPage'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => params('consulting')
export async function generateMetadata({ params }: Props) {
  const p = find(`/consulting/${(await params).slug}`)
  return { title: `${p?.title} | Nuroen`, description: p?.head }
}
export default async function Page({ params }: Props) {
  return <ContentPage url={`/consulting/${(await params).slug}`} />
}
