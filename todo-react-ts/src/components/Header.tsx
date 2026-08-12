import { type HeaderProps } from "../types/types";

const Header = ({ title, count }: HeaderProps) => {
  return (
    <>
      <header>
        <label htmlFor="sidebar_toggle">
          <img src="images/hamburger.png" alt="Toggle Sidebar" />
        </label>
        <dl>
          <dt>
            <time>{title}</time>
          </dt>
          <dd>{count}</dd>
        </dl>
      </header>
    </>
  );
};

export default Header;
