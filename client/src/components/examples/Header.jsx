import Header from '../Header'

export default function HeaderExample() {
  return <Header showMenuButton={true} onMenuClick={() => console.log('Menu clicked')} />
}