import React from 'react';

export default function Animated({
  animationIn = 'fadeIn', animationOut = 'fadeOut', animationInDuration,
  animationOutDuration, animationInDelay, isVisible = true,
  className = '', style, children,
}) {
  const animation = isVisible ? animationIn : animationOut;
  const duration = isVisible ? animationInDuration : animationOutDuration;
  const mergedStyle = {
    ...style,
    ...(duration ? { animationDuration: `${duration}ms` } : {}),
    ...(animationInDelay ? { animationDelay: `${animationInDelay}ms` } : {}),
  };

  return <div className={`animated ${animation} ${className}`.trim()} style={mergedStyle}>{children}</div>;
}
