import useInView from '../hooks/useInView.js';

// Fades and slides its content in when it scrolls into view.
// Pass the page's reveal class (for example "ab-reveal") in className; "is-visible" is added on reveal.
export default function Reveal({ as: Tag = 'div', className = '', delay = 0, style, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`${className}${inView ? ' is-visible' : ''}`}
      style={delay ? { transitionDelay: `${delay}ms`, ...style } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
