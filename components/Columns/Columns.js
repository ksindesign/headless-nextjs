export const Columns = ({
  isStackedOnMobile,
  children,
  backgroundColor,
  textColor,
}) => {
  const textColorStyle = textColor ? { color: textColor } : {};
  const backgroundColorStyle = backgroundColor
    ? { background: backgroundColor }
    : {};

  return (
    <div className="my-10">
      <div
        style={{
          ...textColorStyle,
          ...backgroundColorStyle,
        }}
      >
        <div
          className={`${
            isStackedOnMobile ? "block md:flex" : "flex"
          } max-w-5xl mx-auto`}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
