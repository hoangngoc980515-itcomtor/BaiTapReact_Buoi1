function Item(props) {
  return (
    <div className="flex flex-col overflow-hidden rounded border border-gray-300 bg-white shadow-sm">
      <img src={props.img} alt={props.title} className="w-full" />
      <div className="flex-1 p-5">
        <h4 className="mb-3 text-2xl">{props.title}</h4>
        <p>{props.desc}</p>
      </div>
      <div className="border-t border-gray-300 bg-gray-100 px-5 py-3">
        <a
          href="#"
          className="inline-block rounded bg-blue-600 px-3 py-1.5 text-white hover:bg-blue-700"
        >
          Find Out More!
        </a>
      </div>
    </div>
  )
}

export default Item
