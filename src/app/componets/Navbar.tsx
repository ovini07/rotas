export default function Navbar(){
    return(
        <nav className="p-5 bg-black flex justify-end items-center">
      <ul className=" flex justify-center items-center text-2xl gap-4 text-white">
        <li><a href="/home">home</a></li>
        <li><a href="/sobre">sobre</a></li>
        <li><a href="/contatos">contato</a></li>
         <li><a href="/">Pagina Inicial</a></li>
      </ul>
    </nav>
    );
}