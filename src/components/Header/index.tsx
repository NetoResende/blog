'use client'

export default function Header(){
  return (
    <>
      <h1 className="text-red-500 hover:text-red-700 text-xl bg-red-100 hover:bg-red-300 transition duration-300"
      onClick={()=> alert(123)}
      >
        App Principal
      </h1>
    </>
  )
}
