import React, { Suspense, lazy } from "react";
import { Link, Route, Routes } from "react-router-dom";
// import Table from "./component/sortTable/table";
// import Chartjs from "./component/charjs";
import Linkeddropdown from "./component/linked-dropdown";
// import Counter from "./component/counter";
import Apicall from "./component/apicall";
import Parent from "./component/datapass/parent";
// import Memoization from "./component/memoization";
import Shopingcard from "./component/shopingcard/shopingcard";
import Checkbox from "./component/checkbox";
import Checkboxnew from "./component/checkboxNew";
import ErrorBoundary from "./component/ErrorBoundary";
import Togglebutton from "./component/togglebutton";
import SearchComponent from "./component/debouncedSearch";



// Lazy imports
const Table = lazy(() => import("./component/sortTable/table"));
const Chartjs = lazy(() => import("./component/charjs"));
const Counter = lazy(() => import("./component/counter"));
const Memoization = lazy(() => import("./component/memoization"));
function App() {
  return (
    <>
      <nav style={{display:"flex", justifyContent:"space-around"}}>
        <Link to="/sortTable/table">Table</Link>
        <Link to="/charjs">ChartJS</Link>
        <Link to="/linked-dropdown">Linkeddropdown</Link>
        <Link to="/counter">Counter</Link>
        <Link to="/apicall">Apicall</Link>
        <Link to="/datapass/parent">Parent</Link>
        <Link to="/shopingcard/shopingcard">Shopingcard</Link>
        <Link to="/checkbox">Checkbox</Link>
        <Link to="/checkboxNew">Checkboxnew</Link>
        <Link to="/memoization">Memoization</Link>
        <Link to="/togglebutton">ToggleButton</Link>
        <Link to="/debouncedSearch">Debounce</Link>
      </nav>
      <Suspense fallback={<h2>Loading Component...</h2>}>
      <Routes>
        <Route path="/sortTable/table" element={<Table/>}/>
        <Route path="/charjs" element={<Chartjs/>}/>
        <Route path="/linked-dropdown" element={<ErrorBoundary><Linkeddropdown /></ErrorBoundary>}/>
        <Route path="/counter" element={<Counter/>}/>
        <Route path="/apicall" element={<ErrorBoundary><Apicall /></ErrorBoundary>}/>
        <Route path="/datapass/parent" element={<Parent/>}/>
        <Route path="/shopingcard/shopingcard" element={<Shopingcard/>}/>
        <Route path="/checkbox" element={<Checkbox/>}/>
        <Route path="/checkboxNew" element={<Checkboxnew/>}/>
        <Route path="/memoization" element={<Memoization/>}/>
        <Route path="/togglebutton" element={<Togglebutton/>}/>
        <Route path="/debouncedSearch" element={<SearchComponent/>}/>
      </Routes>
      </Suspense>
    </>
  );
}
export default App;
