/* @refresh reload */
import { render } from 'solid-js/web';
import { Router, Route, Navigate } from '@solidjs/router';
import './index.css';
import App from './App.tsx';
import ChartGrid from './ChartGrid.tsx';

const root = document.getElementById('root')

render(
  () => (
    <Router root={App}>
      <Route path='/' component={() => <Navigate href='/retention' />} />
      <Route path='/:category' component={ChartGrid} />
    </Router>
  ),
  root!
)
