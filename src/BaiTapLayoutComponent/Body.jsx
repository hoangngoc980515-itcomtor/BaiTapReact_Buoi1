import Banner from './Banner'
import Item from './Item'

const danhSachSanPham = [
  {
    id: 1,
    img: 'https://placehold.co/500x325',
    title: 'Card title',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.',
  },
  {
    id: 2,
    img: 'https://placehold.co/500x325',
    title: 'Card title',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.',
  },
  {
    id: 3,
    img: 'https://placehold.co/500x325',
    title: 'Card title',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.',
  },
  {
    id: 4,
    img: 'https://placehold.co/500x325',
    title: 'Card title',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.',
  },
]

function Body() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4">
      <Banner />
      <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {danhSachSanPham.map((sanPham) => (
          <Item
            key={sanPham.id}
            img={sanPham.img}
            title={sanPham.title}
            desc={sanPham.desc}
          />
        ))}
      </div>
    </main>
  )
}

export default Body
