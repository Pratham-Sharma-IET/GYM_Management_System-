import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Form from "./Components/Form";
import ViewUsers from "./Components/ViewUsers";
import RootLayout from "./Components/RootLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { path: "/add-user", element: <Form /> },
      { path: "/view-users", element: <ViewUsers /> },
    ],
  },
  ,
]);

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}
