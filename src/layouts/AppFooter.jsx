export default function AppFooter() {
  return (
    <footer className="d-flex justify-content-between bg-footer">
      <div>
        <span className="h5">GameVault</span>
      </div>
      <div>
        <span>&copy;{new Date().getFullYear}GameVault. Crafted by Marco Manvati</span>
      </div>
    </footer>
  )
}
