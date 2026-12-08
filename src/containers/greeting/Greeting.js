import React, {useContext} from "react";
import {Fade} from "react-reveal";
import {Link} from "react-router-dom";
import "./Greeting.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";

import {greeting} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Greeting() {
  const {isDark} = useContext(StyleContext);
  if (!greeting.displayGreeting) {
    return null;
  }
  const verticals = greeting.verticals || [];
  return (
    <Fade bottom duration={1000} distance="40px">
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div>
              <h1
                className={isDark ? "dark-mode greeting-text" : "greeting-text"}
              >
                {" "}
                {greeting.title}{" "}
              </h1>
              <h2
                className={
                  isDark
                    ? "dark-mode greeting-text-second"
                    : "greeting-text-second"
                }
              >
                {greeting.title2}
              </h2>
              <p
                className={
                  isDark
                    ? "dark-mode greeting-text-p"
                    : "greeting-text-p subTitle"
                }
              >
                {greeting.subTitle}
              </p>
              {verticals.length > 0 && (
                <div className="greeting-verticals">
                  {verticals.map(vertical => (
                    <section
                      className={
                        isDark ? "vertical-card dark-mode" : "vertical-card"
                      }
                      key={vertical.title}
                    >
                      <h3 className="vertical-title">{vertical.title}</h3>
                      {vertical.tagline && (
                        <p className="vertical-tagline">{vertical.tagline}</p>
                      )}
                      {vertical.highlight && (
                        <p className="vertical-highlight">
                          {vertical.highlight}
                        </p>
                      )}
                      <ul className="vertical-points">
                        {vertical.points.map(point => (
                          <li key={point.title}>
                            <span className="vertical-point-title">
                              {point.link ? (
                                <Link to={point.link}>{point.title}</Link>
                              ) : (
                                point.title
                              )}
                            </span>{" "}
                            {point.text}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              )}
              <SocialMedia />
              <div className="button-greeting-div">
                <Button
                  text="Contact me"
                  href="mailto:stefonalfaro@gmail.com"
                />
                {greeting.resumeLink && (
                  <Button
                    text="My Resume"
                    newTab={true}
                    href={greeting.resumeLink}
                  />
                )}
                <Button
                  text="UpWork"
                  href="https://www.upwork.com/freelancers/stefonalfaro"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fade>
  );
}
