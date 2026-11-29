export default function AppFooter() {
  return (
    <footer className="d-flex justify-content-between py-3 bg-footer">
      <div>
        <span className="h5 ms-4 mb-1 text-white">GameVault</span>
      </div>
      <div>
        <span className="me-3 text-white">&copy;{new Date().getFullYear()} GameVault. Crafted by Marco Manvati</span>
      </div>
    </footer>
  )
}
