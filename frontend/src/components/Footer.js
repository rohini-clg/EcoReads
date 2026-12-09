
function Footer() {
  return (
    <footer className="bg-dark text-light mt-5 pt-4 pb-3">

      <div className="container">

        <div className="row">

          {/* ABOUT */}
          <div className="col-md-4 mb-3">
            <h5>SecondHand Books</h5>
            <p className="small">
              Buy and sell second-hand books easily. Save money and help others learn.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="col-md-4 mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/sell" className="text-light text-decoration-none">Sell Book</a></li>
              <li><a href="/mybooks" className="text-light text-decoration-none">My Books</a></li>
            </ul>
          </div>

          {/* CONTACT / SOCIAL */}
          <div className="col-md-4 mb-3">
            <h5>Connect</h5>

            <p className="small mb-1">
              📧 Email: yourmail@gmail.com
            </p>

            <div>

              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noreferrer"
                className="text-light me-3"
              >
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                rel="noreferrer"
                className="text-light me-3"
              >
                LinkedIn
              </a>

              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noreferrer"
                className="text-light"
              >
                Twitter
              </a>

            </div>

          </div>

        </div>

        <hr />

        <div className="text-center small">
          © {new Date().getFullYear()} SecondHand Books | All rights reserved
        </div>

      </div>

    </footer>
  );
}

export default Footer;