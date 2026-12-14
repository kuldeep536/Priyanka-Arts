function Footer() {
  return (
    <footer
      id="contact"
      className="mt-16 py-8 border-t border-[#d9d0c3]"
    >
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">

        <a href="#" className="font-serif text-3xl italic">
          priyankaagrawalart
        </a>

        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:opacity-50">Instagram</a>
          <a href="#" className="hover:opacity-50">Pinterest</a>
          <a href="mailto:hello@kuldeeparts.com" className="hover:opacity-50">
            Email
          </a>
        </div>

        <p className="text-xs text-gray-500">
          © 2026 priyankaagrawalart. All rights reserved.
        </p>

      </div>
    </footer>
  );
}
export default Footer