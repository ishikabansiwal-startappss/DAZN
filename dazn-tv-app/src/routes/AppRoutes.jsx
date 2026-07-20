import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Loader from "../components/feedback/Loader/Loader";

const Home = lazy(() => import("../features/Home/Home"));
const Live = lazy(() => import("../features/Live/Live"));
const Fixtures = lazy(() => import("../features/Fixtures/Fixtures"));
const Favorites = lazy(() => import("../features/Favorites/Favorites"));
const Category = lazy(() => import("../features/Category/Category"));
const MediaDetail = lazy(() => import("../features/MediaDetail/MediaDetail"));

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={
            <Suspense fallback={<Loader />}>
              <Home />
            </Suspense>
          }
        />
        <Route
          path="/live"
          element={
            <Suspense fallback={<Loader />}>
              <Live />
            </Suspense>
          }
        />
        <Route
          path="/fixtures"
          element={
            <Suspense fallback={<Loader />}>
              <Fixtures />
            </Suspense>
          }
        />
        <Route
          path="/favorites"
          element={
            <Suspense fallback={<Loader />}>
              <Favorites />
            </Suspense>
          }
        />
        <Route
          path="/category/:id"
          element={
            <Suspense fallback={<Loader />}>
              <Category />
            </Suspense>
          }
        />
        <Route
          path="/media/:id"
          element={
            <Suspense fallback={<Loader />}>
              <MediaDetail />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
};

export default AppRoutes;