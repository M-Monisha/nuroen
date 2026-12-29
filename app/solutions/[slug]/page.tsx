import ContentPage, { find, params } from '@/components/ContentPage'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => params('solutions')
export async function generateMetadata({ params }: Props) {
  const p = find(`/solutions/${(await params).slug}`)
  return { title: `${p?.title} | Nuroen`, description: p?.head }
}
export default async function Page({ params }: Props) {
  return <ContentPage url={`/solutions/${(await params).slug}`} />
}
