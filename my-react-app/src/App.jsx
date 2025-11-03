import './App.css';
import About from './components/About/About.jsx';

/**
 * The root component of the application.
 * 
 * Renders the main layout structure of the app with several page sections:
 * - About
 * - Degrees
 * - Employment
 * - Faculty
 * - Contact
 * 
 * Each section is represented by a `<section>` tag with a unique ID for navigation or styling.
 * The About section loads a dedicated `<About />` component.
 *
 * @component
 * @returns {JSX.Element} The rendered layout of the application.
 */
function App() {

    return (
        <div className='App'>
            <section id='About'><About title='iSchool @ RIT'/></section>
            <section id='Degrees'></section>
            <section id='Employment'></section>
            <section id='Faculty'></section>
            <section id='Contact'></section>
        </div>
    );
};

export default App;
