let navState;

export function toggleNavbar() {
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.toggle("translate-x-full"); // ซ่อน
    sidebar.classList.toggle("translate-x-0");    // แสดง
}

export function navMenu() {
    const hoverEffect = `transition-colors duration-200 hover:text-blue-400`;
    return /*html*/`
        <a href="/dashboard" class="${hoverEffect}">Dashboard</a>
        <a href="/validators" class="${hoverEffect}">Validators</a>
        <a href="/explorer" class="${hoverEffect}">Explorer</a>
        <a href="/document" class="${hoverEffect}">API & Docs</a>
    `;
}

export function navbar() {
    return /*html*/`
    <div class="flex justify-between items-center text-white p-4">

      <div class="flex gap-4 items-center">
        <a href="/">
            <img src="/logo.svg" class="h-8 inline-block" alt="Logo" />
            <span class="font-bold">KKEY Protocol</span>
        </a>
      </div>

      <div class="hidden lg:flex gap-x-8 items-center">
        ${navMenu()}
        <div>
            <appKit-button></appKit-button>
        </div>
      </div>

      <div class="lg:hidden p-2 px-4">
        <a onclick="toggleNavbar()" class="text-xl">☰</a>
      </div>

      <div id="sidebar" class="lg:hidden fixed top-0 right-0 text-sm h-screen w-128 max-w-[90%] bg-gray-800 text-white transform translate-x-full transition-transform duration-300 ease-in-out flex flex-col gap-4 p-4 shadow-lg">
        <button onclick="toggleNavbar()" class="ml-auto p-2 px-4 text-xl">☰</button>
        ${navMenu()}
        <hr class="opacity-20">
        <div class="mx-auto">
            <appKit-button></appKit-button>
        </div>
      </div>
    </div>
  `;
}
