import { useSwipeable } from "react-swipeable";
import { useNavigate } from "react-router-dom";

const routes = ["/", "/history", "/stats", "/profile"];

export const useSwipeNavigation = (currentPath) => {
  const navigate = useNavigate();
  const index = routes.indexOf(currentPath);

  return useSwipeable({
    onSwipedLeft: () => {
      if (index < routes.length - 1) navigate(routes[index + 1]);
    },
    onSwipedRight: () => {
      if (index > 0) navigate(routes[index - 1]);
    },
    trackMouse: true,
  });
};
