import * as React from 'react';

export function useFocus() {
  const [isFocused, setIsFocused] = React.useState(false);

  const focusProps = {
    onFocus: () => setIsFocused(true),
    onBlur: () => setIsFocused(false),
  };

  return { isFocused, focusProps };
}
