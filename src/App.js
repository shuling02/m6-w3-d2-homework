import React from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link,
  useParams
} from "react-router-dom";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";


export default function App() {
  //Insert router, links here
  return (
    <Router>
      <div className="container mt-5">
        <h2>TV APPS</h2>

        <Link to="/netflix">
          <img
            className="nf"
            src="https://upload.wikimedia.org/wikipedia/commons/6/69/Netflix_logo.svg"
            alt="Netflix"
          />
        </Link>

        <Link to="/hbomax">
          <img
            className="hb"
            src="https://upload.wikimedia.org/wikipedia/commons/1/17/HBO_Max_Logo.svg"
            alt="HBO MAX"
          />
        </Link>

        <Link to="/hulu">
          <img
            className="hu"
            src="https://www.logo.wine/a/logo/Hulu/Hulu-Logo.wine.svg"
            alt="Hulu"
          />
        </Link>

        <Link to="/prime">
          <img
            className="pr"
            src="https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png"
            alt="Prime Video"
          />
        </Link>

        <Switch>
          <Route path="/:id">
            <Child />
          </Route>
        </Switch>
      </div>
    </Router>
  );
}

function Child() {

  // Below this comment, there's one major key script missing
  let { id } = useParams();

  return (
    <div>
      <h3>You Selected:<span>{id}</span></h3>
    </div>
  );
}
