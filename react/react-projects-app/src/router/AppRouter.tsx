import { Routes, Route } from "react-router";
import Home from "../pages/Home";
import Detail from "../pages/Detail";
import Create from "../pages/Create";
import Edit from "../pages/Edit";
import Error404 from "../pages/Error404";

function AppRouter() {

    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/index" element={<Home />} />
            <Route path="/projects/:id" element={<Detail />} />
            <Route path="/create" element={<Create />} />
            <Route path="/edit/:id" element={<Edit />} />
            <Route path="*" element={<Error404 />} />
        </Routes>

    );

}

export default AppRouter;