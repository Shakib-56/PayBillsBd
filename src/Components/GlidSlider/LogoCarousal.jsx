import React, { useEffect } from "react";
import Glide from "@glidejs/glide";
import desco from "../../assets/desco.png";
import jbc from "../../assets/JBC_Logo.png";
import nesco from "../../assets/nesco-logo.png";
import polliBiddut from "../../assets/polliBiddut.png";
import titas from "../../assets/titas-logo.png";

const LogoCarousal = () => {
  useEffect(() => {
    const slider = new Glide(".glide-09", {
      type: "carousel",
      autoplay: 1,
      animationDuration: 4500,
      animationTimingFunc: "linear",
      perView: 3,
      classes: {
        nav: {
          active: "[&>*]:bg-wuiSlate-700",
        },
      },
      breakpoints: {
        1024: {
          perView: 2,
        },
        640: {
          perView: 1,
          gap: 36,
        },
      },
    }).mount();

    return () => {
      slider.destroy();
    };
  }, []);

  return (
    <>
      <div className="max-w-7xl md:px-20 md:py-10 py-6 overflow-x-hidden bg-green-100 mx-auto">
        <div className="glide-09 relative">
          {/* <!-- Slides --> */}
          <div data-glide-el="track">
            <ul className="whitespace-no-wrap  flex-no-wrap [backface-visibility: hidden] [transform-style: preserve-3d] [touch-action: pan-Y] [will-change: transform] relative flex w-full overflow-hidden p-0">
              <li>
                <img
                  src={titas}
                  className="m-auto h-20  shadow-sm max-h-full w-auto max-w-full"
                />
              </li>
              <li>
                <img
                  src={nesco}
                  className="m-auto h-20 max-h-full w-auto max-w-full"
                />
              </li>
              <li>
                <img
                  src={jbc}
                  className="m-auto h-20 max-h-full w-auto max-w-full"
                />
              </li>
              <li>
                <img
                  src={polliBiddut}
                  className="m-auto h-20 max-h-full w-auto max-w-full"
                />
              </li>
              <li>
                <img
                  src={desco}
                  className="m-auto h-20 max-h-full w-auto max-w-full"
                />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};
export default LogoCarousal;
