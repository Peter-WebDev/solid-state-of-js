import { A } from '@solidjs/router';

export default function Footer() {
    return (
        <div class='wrapper'>
            <footer class='footer'>
                <nav class='footer-nav'>
                    <A href='/retention' class='chart-button' activeClass='chart-button-active'>Retention</A>
                    <A href='/interest' class='chart-button' activeClass='chart-button-active'>Interest</A>
                    <A href='/usage' class='chart-button' activeClass='chart-button-active'>Usage</A>
                    <A href='/awareness' class='chart-button' activeClass='chart-button-active'>Awareness</A>
                </nav>
            </footer>
        </div>
    );
}
