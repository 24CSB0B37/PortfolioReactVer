import "./About.css";

export default function About() {
  return (
    <section id="about" className="section about">
      <h2 className="sectiontitle">About</h2>
      <div className="aboutlayout">
        <div className="aboutcopy">
          <p>
            Hello! I'm Saketh, an engineering student who splits time between
            embedded programming, web security, physics, and software
            development. I study Computer Engineering and mostly work on a
            handful of side projects that exist to satisfy my curiosity.
          </p>
          <p>Currently, I am:</p>
          <ul className="aboutitems">
            <li>Developing a Game Engine</li>
            <li>Learning to design algorithms</li>
            <li>Developing a gesture-controlled piano.</li>
          </ul>
        </div>
        <div className="macterminal" aria-hidden="true">
          <div className="macterminalwindow">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>
          <pre className="maccode">
            <code>{`//Try This
int main() {
  int arr[3] = {10, 20, 30};
  int x = 1[arr];
  printf("%d", x);
}`}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
