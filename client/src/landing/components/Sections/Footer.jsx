import React from "react";
import styled from "styled-components";
import { Link } from "react-scroll";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../../style/index.css";
import "../../style/flexboxgrid.min.css";
import { BsArrowUpSquareFill } from "react-icons/bs";
export default function Contact() {
  const getCurrentYear = () => {
    return new Date().getFullYear();
  };

  return (
    <Wrapper>
      <div className="darkBg">
        <div className="container">
          <InnerWrapper
            className="flexSpaceCenter"
            style={{ padding: "30px 0" }}
          >
            <StyleP className="whiteColor font15">
              © {getCurrentYear()} -{" "}
              <span className="extraBold  font20">
                {" "}
                <a
                  className="copyright"
                  href="http://www.techcreaturesolution.com/"
                  target="_abc"
                >
                  Tech Creature Solution
                </a>
              </span>{" "}
              All Right Reserved
            </StyleP>

            <Link
              className="blueColor animate pointer font13"
              to="home"
              smooth={true}
              offset={-80}
              style={{
                fontSize: "40px",
                position: "fixed",
                bottom: "100px",
                right: "40px",
              }}
            >
              <BsArrowUpSquareFill />
            </Link>
          </InnerWrapper>
        </div>
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  width: 100%;
`;
const InnerWrapper = styled.div`
  @media (max-width: 550px) {
    flex-direction: column;
  }
`;
const StyleP = styled.p`
  @media (max-width: 550px) {
    margin: 20px 0;
  }
`;
