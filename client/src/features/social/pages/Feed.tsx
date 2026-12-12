function Feed() {
  return (
    <div>
      <section>
        <article>
        
          <header>
            <a href="">
              {" "}
              {/* link to user profile*/}
              <span>
                Alonso Nuñez <img src="/icons/spanish-flag.svg" alt="" />
              </span>
              <p>Learning English</p>
            </a>
          </header>
          <span>2 hours ago</span>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi, in.
          </p>

        {/* optionals if user sends*/}
          <video src=""></video>
          <img src="" alt="" />

          <div>
            <img src="" alt="" /> {/* send request */}
            <img src="" alt="" /> {/* report account */}
          </div>

        </article>
      </section>
    </div>
  );
}

export default Feed;