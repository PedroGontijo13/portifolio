import React from "react";
function Footer() {
  return (
    <footer
      style={{
        position: "fixed",
        bottom: "0",
        width: "100%",
        color: "#fff",
        textAlign: "center",
        padding: "10px",
      }}
    >
      <p className="text-xs text-center text-dark-content dark:text-light-content w-full">
        Designed and Coded by{" "}
        <a
          className="font-medium"
          href="https://github.com/PedroGontijo13"
          target="_blank"
          rel="noreferrer noopener"
        >
          PTG
        </a>{" "}
        with
        <span className="text-gradient font-medium"> Love</span> &
        <span className="text-gradient font-medium"> Coffee</span>
      </p>
    </footer>
  );
}
export default Footer;
