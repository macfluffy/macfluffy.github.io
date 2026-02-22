import { Route, Routes } from 'react-router';

// Pages
import { HomePage } from '../pages/homePage';
import { PageLayout } from '../pages/pageLayout';


// This function handles the routing of traffic, 
// auto-loading the pages depending on the entered path
export function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={ <PageLayout /> }>
                <Route index element={ <HomePage /> } />
            </Route>
        </Routes>
    );
}