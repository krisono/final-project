const pageContent = {
  "#home": `
    <header class="hero">
      <div class="hero-overlay"></div>
      <div class="hero-container">
        <div class="hero-line"></div>
        <div class="hero-content">
          <h1>Header goes here</h1>
          <h3>Less important text goes here</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit<br />Fugiat
            aliquid minus nemo sed est.
          </p>
          <a class="read-more" href="#">Read More</a>
        </div>
      </div>
    </header>

    <main>
      <section class="quote-section">
        <div class="quote-container">
          <p class="quote-text">
            "Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium totam rem aperiam eaque ipsa quae
            ab illo inventore veritatis et quasi architecto beatae vitae dicta
            sunt explicabo. Iste natus error sit voluptatem accusantium
            doloremque laudantium totam rem aperiam eaque ipsa quae ab illo
            inventore veritatis et quasi architecto beatae vitae dicta sunt
            explicabo"
          </p>
          <p class="quote-name">John Smith</p>
          <p class="quote-title">Corporation CEO, books author.</p>
        </div>
      </section>

      <section class="events-section">
        <div class="events-container">
          <h2>UPCOMING EVENTS:</h2>
          <div class="events-line"></div>

          <div class="events-list">
            <div class="event-card">
              <div class="event-date">
                <span class="day">06</span>
                <span class="month">JUN</span>
              </div>
              <div class="event-info">
                <h4>Sed et perspiciatis unde omnis iste natus</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid temporibus quos aspernatur</p>
              </div>
            </div>
            <div class="event-card">
              <div class="event-date">
                <span class="day">30</span>
                <span class="month">JUL</span>
              </div>
              <div class="event-info">
                <h4>Sed et perspiciatis unde omnis iste natus</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid temporibus quos aspernatur</p>
              </div>
            </div>
            <div class="event-card">
              <div class="event-date">
                <span class="day">30</span>
                <span class="month">AUG</span>
              </div>
              <div class="event-info">
                <h4>Sed et perspiciatis unde omnis iste natus</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid temporibus quos aspernatur</p>
              </div>
            </div>
            <div class="event-card">
              <div class="event-date">
                <span class="day">23</span>
                <span class="month">NOV</span>
              </div>
              <div class="event-info">
                <h4>Sed et perspiciatis unde omnis iste natus</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid temporibus quos aspernatur</p>
              </div>
            </div>
            <div class="event-card">
              <div class="event-date">
                <span class="day">23</span>
                <span class="month">DEC</span>
              </div>
              <div class="event-info">
                <h4>Sed et perspiciatis unde omnis iste natus</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid temporibus quos aspernatur</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,

  "#about": `
    <main class="about-page">
      <section class="about-content site-container">
        <div class="about-hero">
          <div class="about-overlay"></div>
        </div>

        <div class="about-title-block">
          <h1>OUR HISTORY:</h1>
          <div class="title-line"></div>
        </div>

        <p class="about-text">
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae
          ab illo inventore veritatis et quasi architecto beatae vitae dicta
          sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
          aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos
          qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui
          dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed
          quia non numquam eius modi tempora incidunt ut labore et dolore magnam
          aliquam quaerat voluptatem.
        </p>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,

  "#gallery": `
    <main class="gallery-page">
      <section class="gallery-content">
        <div class="page-title-block">
          <h1>GALLERY:</h1>
          <div class="title-line"></div>
        </div>

        <div class="gallery-grid">
          <a href="#gallery-food" class="gallery-tile gallery-food" aria-label="Eats"></a>
          <a href="#gallery-concert" class="gallery-tile gallery-concert" aria-label="Concert"></a>
          <a href="#gallery-speech" class="gallery-tile gallery-speaker" aria-label="Motivational speaker"></a>
          <a href="#gallery-balloon" class="gallery-tile gallery-balloons" aria-label="Indoor event gallery"></a>
          <a href="#gallery-toronto" class="gallery-tile gallery-toronto" aria-label="Toronto city"></a>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,

  "#gallery-food": `
    <main class="concert-page food-page">
      <section class="concert-content site-container">
        <div class="concert-hero">
          <div class="concert-overlay"></div>
          <div class="concert-title">
            <span class="gallery-number">01</span>
            <span class="gallery-name">EATS</span>
          </div>
        </div>
        <div class="concert-text">
          <p class="paragraph1">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo.
          </p>
          <p class="paragraph2">
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
            aut fugit, sed quia consequuntur magni dolores eos qui ratione
            voluptatem sequi nesciunt.
          </p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,

  "#gallery-concert": `
    <main class="concert-page">
      <section class="concert-content site-container">
        <div class="concert-hero">
          <div class="concert-overlay"></div>
          <div class="concert-title">
            <span class="gallery-number">02</span>
            <span class="gallery-name">CONCERT</span>
          </div>
        </div>
        <div class="concert-text">
          <p class="paragraph1">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo.
          </p>
          <p class="paragraph2">
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
            aut fugit, sed quia consequuntur magni dolores eos qui ratione
            voluptatem sequi nesciunt.
          </p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,

  "#gallery-speech": `
    <main class="concert-page speech-page">
      <section class="concert-content site-container">
        <div class="concert-hero">
          <div class="concert-overlay"></div>
          <div class="concert-title">
            <span class="gallery-number">03</span>
            <span class="gallery-name">SPEAKER</span>
          </div>
        </div>
        <div class="concert-text">
          <p class="paragraph1">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo.
          </p>
          <p class="paragraph2">
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
            aut fugit, sed quia consequuntur magni dolores eos qui ratione
            voluptatem sequi nesciunt.
          </p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,

  "#gallery-balloon": `
    <main class="concert-page balloon-page">
      <section class="concert-content site-container">
        <div class="concert-hero">
          <div class="concert-overlay"></div>
          <div class="concert-title">
            <span class="gallery-number">04</span>
            <span class="gallery-name">BALLOONS</span>
          </div>
        </div>
        <div class="concert-text">
          <p class="paragraph1">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo.
          </p>
          <p class="paragraph2">
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
            aut fugit, sed quia consequuntur magni dolores eos qui ratione
            voluptatem sequi nesciunt.
          </p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,

  "#gallery-toronto": `
    <main class="concert-page toronto-page">
      <section class="concert-content site-container">
        <div class="concert-hero">
          <div class="concert-overlay"></div>
          <div class="concert-title">
            <span class="gallery-number">05</span>
            <span class="gallery-name">TORONTO</span>
          </div>
        </div>
        <div class="concert-text">
          <p class="paragraph1">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo.
          </p>
          <p class="paragraph2">
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
            aut fugit, sed quia consequuntur magni dolores eos qui ratione
            voluptatem sequi nesciunt.
          </p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,

  "#blog": `
    <main class="blog-page">
      <section class="blog-content">
        <div class="page-title-block">
          <h1>BLOG:</h1>
          <div class="title-line"></div>
        </div>

        <div class="blog-grid">
          <article class="blog-card">
            <div class="blog-date">
              <span class="day">06</span>
              <span class="month">JUN</span>
            </div>
            <a class="blog-info" href="#blog-1">
              <img src="images/blog (2)/blog.png" alt="Blog typewriter" />
              <h2>Sed et perspiciatis unde omnis iste natus</h2>
              <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
            </a>
          </article>
          <article class="blog-card">
            <div class="blog-date">
              <span class="day">30</span>
              <span class="month">JUL</span>
            </div>
            <a class="blog-info" href="#blog-2">
              <img src="images/blog (2)/blog.png" alt="Blog typewriter" />
              <h2>Sed et perspiciatis unde omnis iste natus</h2>
              <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
            </a>
          </article>
          <article class="blog-card">
            <div class="blog-date">
              <span class="day">30</span>
              <span class="month">AUG</span>
            </div>
            <a class="blog-info" href="#blog-3">
              <img src="images/blog (2)/blog.png" alt="Blog typewriter" />
              <h2>Sed et perspiciatis unde omnis iste natus</h2>
              <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
            </a>
          </article>
          <article class="blog-card">
            <div class="blog-date">
              <span class="day">23</span>
              <span class="month">NOV</span>
            </div>
            <a class="blog-info" href="#blog-4">
              <img src="images/blog (2)/blog.png" alt="Blog typewriter" />
              <h2>Sed et perspiciatis unde omnis iste natus</h2>
              <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
            </a>
          </article>
          <article class="blog-card">
            <div class="blog-date">
              <span class="day">23</span>
              <span class="month">DEC</span>
            </div>
            <a class="blog-info" href="#blog-5">
              <img src="images/blog (2)/blog.png" alt="Blog typewriter" />
              <h2>Sed et perspiciatis unde omnis iste natus</h2>
              <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
            </a>
          </article>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,

  "#blog-1": `
    <main class="blogpages-page">
      <section class="blogpages-content">
        <div class="blogpages-hero">
          <img src="images/blog (2)/blog.png" alt="Blog typewriter" />
          <div class="blogpages-overlay"></div>
          <div class="blogpages-date">
            <span class="day">06</span>
            <span class="month">JUN</span>
          </div>
        </div>
        <div class="blogpages-copy">
          <h1>Header #1:</h1>
          <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
          <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
          <h2>Header #2:</h2>
          <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,

  "#blog-2": `
    <main class="blogpages-page">
      <section class="blogpages-content">
        <div class="blogpages-hero">
          <img src="images/blog (2)/blog.png" alt="Blog typewriter" />
          <div class="blogpages-overlay"></div>
          <div class="blogpages-date">
            <span class="day">30</span>
            <span class="month">JUL</span>
          </div>
        </div>
        <div class="blogpages-copy">
          <h1>Header #1:</h1>
          <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
          <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
          <h2>Header #2:</h2>
          <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,

  "#blog-3": `
    <main class="blogpages-page">
      <section class="blogpages-content">
        <div class="blogpages-hero">
          <img src="images/blog (2)/blog.png" alt="Blog typewriter" />
          <div class="blogpages-overlay"></div>
          <div class="blogpages-date">
            <span class="day">30</span>
            <span class="month">AUG</span>
          </div>
        </div>
        <div class="blogpages-copy">
          <h1>Header #1:</h1>
          <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
          <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
          <h2>Header #2:</h2>
          <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,

  "#blog-4": `
    <main class="blogpages-page">
      <section class="blogpages-content">
        <div class="blogpages-hero">
          <img src="images/blog (2)/blog.png" alt="Blog typewriter" />
          <div class="blogpages-overlay"></div>
          <div class="blogpages-date">
            <span class="day">23</span>
            <span class="month">NOV</span>
          </div>
        </div>
        <div class="blogpages-copy">
          <h1>Header #1:</h1>
          <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
          <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
          <h2>Header #2:</h2>
          <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,

  "#blog-5": `
    <main class="blogpages-page">
      <section class="blogpages-content">
        <div class="blogpages-hero">
          <img src="images/blog (2)/blog.png" alt="Blog typewriter" />
          <div class="blogpages-overlay"></div>
          <div class="blogpages-date">
            <span class="day">23</span>
            <span class="month">DEC</span>
          </div>
        </div>
        <div class="blogpages-copy">
          <h1>Header #1:</h1>
          <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
          <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
          <h2>Header #2:</h2>
          <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,

  "#contact": `
    <main class="contact-page">
      <section class="contact-content site-container">
        <div class="page-title-block">
          <h1>CONTACT US:</h1>
          <div class="title-line"></div>
        </div>

        <div class="contact-layout">
          <form class="contact-form" action="#" method="post">
            <input type="text" name="name" placeholder="Your name..." />
            <input type="email" name="email" placeholder="Email Address..." />
            <input type="text" name="company" placeholder="Company..." />
            <textarea name="message" placeholder="Message..."></textarea>
            <button type="submit">SEND MESSAGE</button>
          </form>

          <div class="contact-map">
            <img src="images/Contact/c9630e6a0d4eea8424c9e77634f917b5.png" alt="Map location" />
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <a class="footer-logo" href="#home">eventsy</a>
      <div class="footer-contact">
        <p>420 Smoke St. Los Angeles, CA 46318</p>
        <p>(213)-467-2627</p>
        <p>info@eventsy.com</p>
      </div>
      <form class="newsletter">
        <input type="email" placeholder="Enter your email to join newsletter…" />
        <button type="submit">SUBSCRIBE</button>
      </form>
      <div class="socials">
        <a href="#"><img src="images/social/facebook.svg" alt="Facebook" /></a>
        <a href="#"><img src="images/social/instagram.svg" alt="Instagram" /></a>
        <a href="#"><img src="images/social/twitter.svg" alt="Twitter" /></a>
      </div>
      <p class="copyright">Copyright 2019 eventsy. All rights reserved</p>
    </footer>
  `,
};

export function loadData(pageID) {
  const app = document.querySelector("#app");
  app.innerHTML = pageContent[pageID] || `<p>Page Not Found</p>`;
}
