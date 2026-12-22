import { Link } from "react-router";

function AboutMe() {
  return (
    <section>
      <h1 className="text-white fw-bold text-center">About Me</h1>
      <div className="container my-5">
        <div className="card bg-dark text-light border-secondary rounded-4 p-4">
          <div className="row align-items-center g-4">
            {/* Immagine profilo */}
            <div className="col-md-3 text-center">
              <img
                src="src/assets/profile.jpg"
                className="img-fluid rounded-4"
                alt="Profile"
              />
            </div>

            {/* Presentazione */}
            <div className="col-md-9">
              <div className="card-body">
                <span className="badge rounded-pill bg-danger mb-3">
                  Boolean Careers · Full-Stack Student
                </span>

                <h1 className="card-title fw-bold">
                  Ciao, sono il creatore di
                  <span className="d-block text-danger">GameVault</span>
                </h1>

                <p className="card-text text-secondary mt-3">
                  Appassionato di videogiochi e sviluppo web. Con GameVault ho
                  trasformato le mie passioni in un progetto digitale.
                </p>

                <div className="d-flex flex-wrap gap-3 mt-4">
                  <Link
                    to="https://github.com/MarcusOrion"
                    className="btn btn-outline-light"
                    target="_blank"
                  >
                    GitHub
                  </Link>

                  <Link
                    to="https://www.linkedin.com/in/marco-manvati-228962315/"
                    className="btn btn-outline-light"
                    target="_blank"
                  >
                    LinkedIn
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
