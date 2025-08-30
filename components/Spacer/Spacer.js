export const Spacer = ({ height }) => {
  const heightStyle = height ? { height: height } : {};

  return <div style={heightStyle} className="my-10"></div>;
};
