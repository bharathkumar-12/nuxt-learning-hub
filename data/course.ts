import type { Course, QuizQuestion } from '../lib/course'

// Shorthand for a multiple-choice question: q(text, options, indexOfCorrectOption, explanation).
const q = (text: string, options: string[], answer: number, why: string): QuizQuestion => ({ q: text, options, answer, why })

/**
 * Lesson videos are placeholders: every lesson without its own `videoId` shows `course.videoId`.
 * Add `videoId: '<youtube id>'` to a lesson to give it its own video.
 */
const course: Course = {
	title: 'Mastering Web Development',
	tagline: 'A structured path from your first HTML page to a deployed Vue.js application.',
	videoId: 'fTPCKnZZ2dk',
	chapters: [
		{
			title: 'Introduction to Web Development',
			slug: '1-introduction-to-web-development',
			blurb: 'How the web fits together, and the tools you will use every day.',
			icon: 'globe',
			lessons: [
				{
					title: 'What is Web Development?',
					slug: '1-what-is-web-development',
					duration: '10 min',
					summary: 'Web development is the work of building websites and web applications: the pages people see, the logic behind them, and the systems that deliver both. This lesson maps the main roles and shows what you will build in this course.',
					outcomes: ['Describe what web developers build and how the work divides into specialisations', 'Name the three core languages of the browser and what each one is for', 'Know how this course is structured and what you will have built by the end'],
					code: {
						lang: 'html',
						caption: 'The smallest useful web page',
						body: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Hello, web</title>
  </head>
  <body>
    <h1>Hello, web</h1>
  </body>
</html>`,
					},
					quiz: [
						q('Which language describes the structure and content of a page?', ['HTML', 'CSS', 'SQL'], 0, 'HTML marks up content (headings, paragraphs, links). CSS styles it and JavaScript adds behaviour.'),
						q('Which of these is not one of the three core languages of the browser?', ['HTML', 'JavaScript', 'Python'], 2, 'Browsers run HTML, CSS and JavaScript. Python is used on servers, not in the browser.'),
					],
				},
				{
					title: 'Frontend vs Backend',
					slug: '2-frontend-vs-backend',
					duration: '12 min',
					summary: "The frontend is everything that runs in the user's browser. The backend runs on servers and handles data, authentication and business rules. Most applications are a conversation between the two over HTTP, and full-stack developers work on both sides.",
					outcomes: ['Explain what runs in the browser and what runs on a server', 'Decide which side of the line a piece of logic belongs on', 'Describe how a frontend asks a backend for data'],
					code: {
						lang: 'js',
						caption: 'The frontend asks, the backend answers',
						body: `// Runs in the browser
const res = await fetch('/api/courses')
const courses = await res.json()

// A server route would answer with JSON such as:
// [{ "title": "Mastering Web Development", "lessons": 30 }]`,
					},
					quiz: [
						q("Where does a page's JavaScript normally run?", ["In the user's browser", 'Only on the web server', 'Inside the database'], 0, "Browsers download and run the page's JavaScript on the user's device. Servers can run JavaScript too (for example with Node.js), but that is the backend."),
						q('Which task must be done on the backend?', ['Animating a dropdown menu', 'Checking a password against stored credentials', 'Choosing a font size'], 1, 'Anything you must be able to trust belongs on the server. Code in the browser can be read and changed by the user.'),
					],
				},
				{
					title: 'How the Web Works',
					slug: '3-how-the-web-works',
					duration: '15 min',
					summary: 'Typing an address sets off a chain of events: DNS turns the domain into an IP address, the browser sends an HTTP request, the server replies with a status code and a response, and the browser renders the result. Knowing the chain makes slow pages and failed requests much easier to debug.',
					outcomes: ['Trace what happens between typing a URL and seeing a page', 'Read the basic parts of an HTTP request and response', 'Recognise common status codes such as 200, 301, 404 and 500'],
					code: {
						lang: 'http',
						caption: 'A request and the start of its response',
						body: `GET /index.html HTTP/1.1
Host: example.com
Accept: text/html

HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8`,
					},
					quiz: [
						q('What does DNS do?', ['Encrypts traffic between browser and server', 'Translates a domain name into an IP address', 'Stores the files of a website'], 1, 'DNS is the internet\'s phone book: it maps names like example.com to the IP address of a server.'),
						q('What does the status code 404 mean?', ['The server crashed', 'The page moved permanently', 'The server could not find the requested resource'], 2, '4xx codes are client-side problems. 404 means nothing exists at that address. A crash would be a 5xx code such as 500.'),
					],
				},
				{
					title: 'Setting Up a Development Environment',
					slug: '4-setting-up-dev-environment',
					duration: '18 min',
					summary: 'A good setup removes friction: a code editor, Node.js with its package manager, Git for version control, and the browser developer tools for inspecting and debugging pages. Set these up once and the rest of the course runs on them.',
					outcomes: ['Install and verify an editor, Node.js and Git', 'Use npm to install a package and run a script', 'Open the browser developer tools and inspect an element'],
					code: {
						lang: 'bash',
						caption: 'Check that your tools are installed',
						body: `node --version
npm --version
git --version`,
					},
					quiz: [
						q('Which tool tracks changes to your code and lets you collaborate on it?', ['Git', 'npm', 'DevTools'], 0, 'Git is a version control system. npm installs packages, and DevTools inspect running pages.'),
						q('What does npm do?', ['Compiles CSS into JavaScript', 'Installs and manages JavaScript packages', 'Hosts your website'], 1, 'npm is the package manager that ships with Node.js. It installs dependencies and runs the scripts in package.json.'),
					],
				},
				{
					title: 'Introduction to HTML, CSS, and JavaScript',
					slug: '5-intro-to-html-css-js',
					duration: '20 min',
					summary: 'The three languages split the work: HTML for structure, CSS for presentation, JavaScript for behaviour. Keeping those concerns separate is what keeps pages maintainable as they grow.',
					outcomes: ['Match a requirement to the language that should handle it', 'Link a stylesheet and a script to an HTML page', 'Build a small page that responds to a click'],
					code: {
						lang: 'html',
						caption: 'All three working together',
						body: `<button id="greet">Say hello</button>

<style>
  button { padding: 0.5rem 1rem; border-radius: 0.5rem; }
</style>

<script>
  document.getElementById('greet')
    .addEventListener('click', () => alert('Hello!'))
</script>`,
					},
					quiz: [
						q("Which language would you change to alter a heading's colour?", ['HTML', 'CSS', 'JavaScript'], 1, 'Colour is presentation, which is the job of CSS.'),
						q('Which language handles behaviour such as reacting to a click?', ['CSS', 'HTML', 'JavaScript'], 2, 'JavaScript listens for events and updates the page in response.'),
					],
				},
			],
		},
		{
			title: 'HTML Basics',
			slug: '2-html-basics',
			blurb: 'Structure, forms and the semantic elements that make pages accessible.',
			icon: 'html',
			lessons: [
				{
					title: 'HTML Structure & Elements',
					slug: '1-html-structure-and-elements',
					duration: '12 min',
					summary: 'An HTML document is a tree of elements. Each element has a tag, optional attributes and content, and elements nest inside one another. The head holds metadata; the body holds everything people see.',
					outcomes: ['Write well-formed elements with attributes and nesting', 'Tell what belongs in the head and what belongs in the body', 'Add links and images with proper alternative text'],
					code: {
						lang: 'html',
						caption: 'Elements, attributes and nesting',
						body: `<article>
  <h1>Title</h1>
  <p>A paragraph with a <a href="/about">link</a>.</p>
  <img src="photo.jpg" alt="A lighthouse at dusk">
</article>`,
					},
					quiz: [
						q('Which attribute gives an image a text alternative?', ['src', 'alt', 'title'], 1, "alt is read by screen readers and shown if the image fails to load. It is not the same as the title attribute's tooltip."),
						q('Where does visible page content go?', ['<head>', '<body>', '<meta>'], 1, 'The head holds metadata such as the title and character set. Visible content belongs in the body.'),
					],
				},
				{
					title: 'Forms and Inputs',
					slug: '2-forms-and-inputs',
					duration: '14 min',
					summary: 'Forms are how pages collect input. A good form pairs every control with a label, chooses the right input type, and lets the browser validate common cases before anything is sent.',
					outcomes: ['Build a form with labelled inputs and a submit button', 'Choose input types such as email, number and date', 'Use built-in validation attributes like required and min'],
					code: {
						lang: 'html',
						caption: 'A labelled, validated form',
						body: `<form action="/subscribe" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>
  <button type="submit">Subscribe</button>
</form>`,
					},
					quiz: [
						q('How do you connect a label to its input?', ["Give the label's for attribute the same value as the input's id", 'Put the label after the input', 'Give both the same class'], 0, 'for/id pairs make the label clickable and give the input an accessible name.'),
						q('Which input type validates an email format and shows a suitable mobile keyboard?', ['type="text"', 'type="email"', 'type="mail"'], 1, 'type="email" is built in. "mail" is not a valid type, so browsers treat it as plain text.'),
					],
				},
				{
					title: 'Semantic HTML',
					slug: '3-semantic-html',
					duration: '13 min',
					summary: 'Semantic elements such as header, nav, main, article and footer say what content is, not just how it looks. Browsers, search engines and assistive technology all rely on that meaning.',
					outcomes: ['Replace generic divs with the element that describes the content', 'Structure a page with landmark regions', 'Explain why semantics matter for accessibility'],
					code: {
						lang: 'html',
						caption: 'Landmark regions',
						body: `<header>
  <nav aria-label="Main">…</nav>
</header>
<main>
  <article>…</article>
</main>
<footer>…</footer>`,
					},
					quiz: [
						q('Why prefer <nav> to <div class="nav">?', ['It loads faster', 'Browsers and assistive technology understand what it is', 'It cannot be styled'], 1, 'A nav element is exposed as a navigation landmark, so screen reader users can jump straight to it.'),
						q('How many visible <main> elements should a page have?', ['One', 'One per section', 'As many as needed'], 0, 'main marks the primary content of the page, so there should be a single visible one.'),
					],
				},
				{
					title: 'Tables and Lists',
					slug: '4-tables-and-lists',
					duration: '16 min',
					summary: 'Lists group related items and tables present data in rows and columns. Using the right element, and labelling table headers, lets assistive technology announce the relationships between cells.',
					outcomes: ['Choose between ordered, unordered and description lists', 'Build an accessible table with a caption and header cells', 'Know when not to use a table'],
					code: {
						lang: 'html',
						caption: 'An accessible data table',
						body: `<table>
  <caption>Weekly study time</caption>
  <thead>
    <tr><th scope="col">Day</th><th scope="col">Minutes</th></tr>
  </thead>
  <tbody>
    <tr><td>Mon</td><td>45</td></tr>
    <tr><td>Wed</td><td>60</td></tr>
  </tbody>
</table>`,
					},
					quiz: [
						q('Which element is right for steps that must happen in order?', ['<ul>', '<ol>', '<dl>'], 1, 'An ordered list (ol) numbers its items and signals that the order matters.'),
						q('Tables should be used for…', ['Page layout', 'Tabular data', 'Image galleries'], 1, 'Use tables for data with rows and columns. Layout is the job of CSS (flexbox and grid).'),
					],
				},
				{
					title: 'Best Practices for Writing HTML',
					slug: '5-best-practices-html',
					duration: '18 min',
					summary: 'Clean HTML is valid, meaningful and accessible: a language on the root element, headings in order, descriptive link text, and names for every control. These habits cost almost nothing and prevent most accessibility bugs.',
					outcomes: ['Apply a checklist for valid, accessible markup', 'Give icon-only controls an accessible name', 'Use headings to describe the outline of a page'],
					code: {
						lang: 'html',
						caption: 'Small details that matter',
						body: `<html lang="en">
  …
  <button type="button" aria-label="Close dialog">×</button>
  <a href="/pricing">See pricing</a>   <!-- not "click here" -->
</html>`,
					},
					quiz: [
						q('Why set the lang attribute on <html>?', ['Screen readers and translation tools use it', 'It makes the page load faster', 'It enables CSS grid'], 0, 'The language tells screen readers which pronunciation rules to use and helps browsers offer translation.'),
						q('Heading levels should…', ['Be chosen by font size', 'Follow the page outline without skipping levels', 'Always start at h3'], 1, 'Pick headings for structure and use CSS for size, so assistive technology can navigate by outline.'),
					],
				},
			],
		},
		{
			title: 'CSS Styling and Layout',
			slug: '3-css-styling-and-layout',
			blurb: 'Selectors, modern layout, motion and responsive design.',
			icon: 'palette',
			lessons: [
				{
					title: 'CSS Selectors and Properties',
					slug: '1-css-selectors-and-properties',
					duration: '14 min',
					summary: 'A CSS rule pairs a selector with declarations. The cascade decides which rule wins when several apply, using origin, specificity and source order, so understanding specificity saves hours of fighting your own styles.',
					outcomes: ['Write type, class, attribute and pseudo-class selectors', 'Predict which of two conflicting rules wins', 'Use combinators to target children and siblings'],
					code: {
						lang: 'css',
						caption: 'Selectors and combinators',
						body: `.card { padding: 1rem; }
.card > h2 { margin-block: 0 0.5rem; }
a:hover { text-decoration: underline; }`,
					},
					quiz: [
						q('Which selector has the highest specificity?', ['p', '.intro', '#intro'], 2, 'An id selector outranks a class selector, which outranks a type selector.'),
						q('What does .card > h2 select?', ['Any h2 inside .card at any depth', 'h2 elements that are direct children of .card', 'The .card that follows an h2'], 1, 'The > combinator matches direct children only. A space would match descendants at any depth.'),
					],
				},
				{
					title: 'Flexbox and Grid Layout',
					slug: '2-flexbox-and-grid-layout',
					duration: '17 min',
					summary: 'Flexbox lays items out along a single axis and is ideal for toolbars, nav bars and centring. Grid lays out rows and columns together and is ideal for page and gallery layouts. Most real interfaces use both.',
					outcomes: ['Align and space items with flexbox', 'Build a responsive grid with repeat and minmax', 'Pick the right tool for a given layout'],
					code: {
						lang: 'css',
						caption: 'A flex row and a responsive grid',
						body: `.row {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
  gap: 1rem;
}`,
					},
					quiz: [
						q('Flexbox is best suited to…', ['Two-dimensional page layouts', 'Laying items out along one axis', 'Printing'], 1, 'Flexbox is one-dimensional (a row or a column). Grid handles rows and columns at the same time.'),
						q('Which property adds space between flex or grid items?', ['gap', 'margin-collapse', 'spacing'], 0, 'gap works in both flexbox and grid and avoids margin hacks on the first and last items.'),
					],
				},
				{
					title: 'CSS Animations and Transitions',
					slug: '3-css-animations-and-transitions',
					duration: '15 min',
					summary: 'Transitions smooth a change between two states, and keyframe animations describe multi-step motion. Animate transform and opacity where you can, and always offer a reduced-motion alternative.',
					outcomes: ['Add a transition to a hover or focus state', 'Write a keyframe animation', 'Respect the prefers-reduced-motion setting'],
					code: {
						lang: 'css',
						caption: 'A transition with a reduced-motion fallback',
						body: `.btn { transition: transform 0.2s ease; }
.btn:hover { transform: translateY(-2px); }

@media (prefers-reduced-motion: reduce) {
  .btn { transition: none; }
}`,
					},
					quiz: [
						q('Which properties are cheapest for the browser to animate?', ['width and height', 'transform and opacity', 'margin and padding'], 1, 'transform and opacity can be handled by the compositor without recalculating layout on every frame.'),
						q('Why add a prefers-reduced-motion rule?', ['To support older browsers', 'To respect users who are sensitive to motion', 'To improve SEO'], 1, 'Some people get dizzy or distracted by animation, and the operating-system setting lets them opt out.'),
					],
				},
				{
					title: 'Responsive Web Design',
					slug: '4-responsive-web-design',
					duration: '19 min',
					summary: 'Responsive design makes one codebase work from a phone to a wide monitor. Start with a small-screen layout, add the viewport meta tag, and use media queries where the content needs more room.',
					outcomes: ['Write mobile-first CSS with min-width media queries', 'Use relative units such as rem and percentages', 'Test a layout at several widths'],
					code: {
						lang: 'css',
						caption: 'Mobile first, then enhance',
						body: `/* index.html: <meta name="viewport" content="width=device-width, initial-scale=1"> */

.layout { display: grid; gap: 1rem; }

@media (min-width: 48rem) {
  .layout { grid-template-columns: 16rem 1fr; }
}`,
					},
					quiz: [
						q('What does "mobile first" mean?', ['Only supporting phones', 'Writing base styles for small screens, then adding media queries for larger ones', 'Hiding content on desktop'], 1, 'The base CSS targets the smallest screen, and min-width queries layer on extra layout as space allows.'),
						q('Which tag makes layouts adapt to the device width on phones?', ['<meta name="viewport">', '<meta name="mobile">', '<link rel="responsive">'], 0, 'Without the viewport meta tag, mobile browsers pretend to be a wide desktop screen and shrink the page.'),
					],
				},
				{
					title: 'CSS Preprocessors (SASS/SCSS)',
					slug: '5-css-preprocessors-sass-scss',
					duration: '20 min',
					summary: 'Sass extends CSS with variables, nesting, mixins and modules, then compiles to plain CSS. Modern CSS now covers some of this natively (custom properties and nesting), so it helps to know what each tool gives you.',
					outcomes: ['Write SCSS with variables and nesting', 'Compile SCSS to CSS', 'Compare Sass variables with native CSS custom properties'],
					code: {
						lang: 'scss',
						caption: 'Variables and nesting in SCSS',
						body: `@use "sass:color";

$brand: #00475e;

.btn {
  background: $brand;
  &:hover { background: color.adjust($brand, $lightness: -6%); }
}`,
					},
					quiz: [
						q('What does a preprocessor such as Sass do?', ['Runs CSS faster in the browser', 'Compiles an extended syntax into plain CSS', 'Replaces HTML'], 1, 'Browsers only understand CSS, so Sass code is compiled into it ahead of time.'),
						q('Which native CSS feature is the closest to a Sass variable?', ['Custom properties such as --brand', '@import', 'The :root pseudo-class on its own'], 0, 'Custom properties are resolved in the browser, so they can change at runtime, unlike Sass variables, which are compiled away.'),
					],
				},
			],
		},
		{
			title: 'JavaScript Fundamentals',
			slug: '4-javascript-fundamentals',
			blurb: 'The language of the browser: values, functions and the DOM.',
			icon: 'braces',
			lessons: [
				{
					title: 'Variables and Data Types',
					slug: '1-variables-and-data-types',
					duration: '12 min',
					summary: 'Variables name values. Use const by default and let when you need to reassign. JavaScript has a small set of primitive types (string, number, boolean, null, undefined, bigint, symbol) and objects for everything else.',
					outcomes: ['Declare variables with const and let', 'Name the primitive types and check them with typeof', 'Explain why var is best avoided'],
					code: {
						lang: 'js',
						caption: 'Declarations and types',
						body: `const name = 'Ada'
let visits = 0
visits += 1

console.log(typeof name)    // 'string'
console.log(typeof visits)  // 'number'
console.log(typeof null)    // 'object' (a long-standing quirk)`,
					},
					quiz: [
						q('Which declaration cannot be reassigned?', ['let', 'const', 'var'], 1, 'const prevents reassignment of the binding. Objects declared with const can still be changed internally.'),
						q('What does typeof null return?', ['"null"', '"object"', '"undefined"'], 1, 'It is a historical bug that was never fixed for compatibility. Check for null with === null.'),
					],
				},
				{
					title: 'Functions and Scope',
					slug: '2-functions-and-scope',
					duration: '14 min',
					summary: 'Functions package reusable logic. Parameters and default values make them flexible, return gives a value back, and scope decides where a variable can be seen.',
					outcomes: ['Write functions with parameters, defaults and return values', 'Explain block and function scope', 'Spot why a variable is not defined'],
					code: {
						lang: 'js',
						caption: 'Parameters, defaults and scope',
						body: `function greet(name = 'friend') {
  const message = \`Hello, \${name}!\`
  return message
}

greet()        // 'Hello, friend!'
greet('Ada')   // 'Hello, Ada!'
// \`message\` is not visible out here: it lives inside the function`,
					},
					quiz: [
						q('A variable declared with let inside a function is visible…', ['Everywhere in the file', 'Only inside the block it is declared in', 'Only after the page loads'], 1, 'let and const are block-scoped, so they exist only inside the braces where they are declared.'),
						q('What does a function return if it has no return statement?', ['null', '0', 'undefined'], 2, 'Functions without an explicit return give back undefined.'),
					],
				},
				{
					title: 'ES6 Features (Let, Const, Arrow Functions)',
					slug: '3-es6-features-let-const',
					duration: '16 min',
					summary: 'ES2015 and later added the tools most modern code leans on: arrow functions, template literals, destructuring, spread and rest, default parameters and modules. They make code shorter and often clearer.',
					outcomes: ['Write arrow functions and know how they treat this', 'Destructure objects and arrays', 'Copy and merge data with the spread operator'],
					code: {
						lang: 'js',
						caption: 'Destructuring, map and spread',
						body: `const { title, duration = '0 min' } = lesson
const titles = lessons.map((l) => l.title)
const merged = { ...defaults, ...overrides }`,
					},
					quiz: [
						q('Arrow functions differ from function expressions because they…', ['Cannot take arguments', 'Do not have their own this', 'Always run asynchronously'], 1, 'An arrow function uses the this of the surrounding scope, which is handy for callbacks.'),
						q('What does ... do in { ...a, ...b }?', ['Spreads the properties into a new object', 'Deletes properties', 'Compares two objects'], 0, 'Spread copies own enumerable properties into the new object, and later spreads override earlier ones.'),
					],
				},
				{
					title: 'DOM Manipulation',
					slug: '4-dom-manipulation',
					duration: '18 min',
					summary: 'The DOM is the live tree the browser builds from your HTML. JavaScript can select nodes, change their content and attributes, and add or remove elements, which is how every interactive page works.',
					outcomes: ['Select elements with querySelector', 'Create, insert and remove elements', 'Choose textContent over innerHTML for untrusted text'],
					code: {
						lang: 'js',
						caption: 'Create and insert an element',
						body: `const list = document.querySelector('#lessons')

const item = document.createElement('li')
item.textContent = 'DOM Manipulation'
list.append(item)`,
					},
					quiz: [
						q('Why prefer textContent to innerHTML for text a user typed?', ['textContent is faster to type', 'innerHTML can run injected markup (XSS)', 'innerHTML is deprecated'], 1, 'Assigning untrusted strings to innerHTML lets an attacker inject scripts. textContent treats it as plain text.'),
						q('What does querySelector return?', ['An array of all matches', 'The first matching element, or null', 'A string'], 1, 'Use querySelectorAll when you need every match.'),
					],
				},
				{
					title: 'Event Listeners and Callbacks',
					slug: '5-event-listeners-and-callbacks',
					duration: '20 min',
					summary: 'Events tell your code that something happened: a click, a key press, a form submit. You register a callback, a function the browser calls later, and receive an event object describing what occurred.',
					outcomes: ['Attach and remove event listeners', 'Read the event object and cancel default behaviour', 'Explain what a callback is'],
					code: {
						lang: 'js',
						caption: 'Handling a click',
						body: `button.addEventListener('click', (event) => {
  event.preventDefault()
  console.log('clicked', event.target)
})`,
					},
					quiz: [
						q('What is a callback?', ['A function passed to another function to be called later', 'A function that returns itself', 'A built-in error type'], 0, 'Event handlers, timers and many APIs take callbacks.'),
						q('What does event.preventDefault() do?', ["Stops the event from bubbling to parents", "Cancels the browser's default action, such as following a link", 'Removes the listener'], 1, 'stopPropagation() is the one that stops bubbling. preventDefault() only cancels the default action.'),
					],
				},
			],
		},
		{
			title: 'Advanced JavaScript Concepts',
			slug: '5-advanced-javascript-concepts',
			blurb: 'Async code, closures, modules and keeping bugs out.',
			icon: 'bolt',
			lessons: [
				{
					title: 'Asynchronous JavaScript (Promises & Async/Await)',
					slug: '1-async-javascript-promises',
					duration: '18 min',
					summary: 'Network requests and timers do not block the page: they return promises that settle later. async and await let you write that flow top to bottom, with try and catch for errors.',
					outcomes: ['Explain the three states of a promise', 'Write async functions with await and try/catch', 'Handle HTTP error statuses from fetch correctly'],
					code: {
						lang: 'js',
						caption: 'Fetching data with async/await',
						body: `async function loadCourse(id) {
  try {
    const res = await fetch(\`/api/courses/\${id}\`)
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
    return await res.json()
  } catch (err) {
    console.error('Could not load course', err)
  }
}`,
					},
					quiz: [
						q('When does fetch() reject its promise?', ['On any 4xx or 5xx response', 'On network failure, but not on HTTP error statuses', 'Never'], 1, 'A 404 still resolves. Check response.ok (or the status) yourself, as the sample does.'),
						q('What does await do?', ['Blocks the whole page', 'Pauses the async function until the promise settles', 'Cancels the promise'], 1, 'Only the async function pauses, and the rest of the page keeps running.'),
					],
				},
				{
					title: 'Closures and Prototypes',
					slug: '2-closures-and-prototypes',
					duration: '15 min',
					summary: "A closure is a function that keeps access to the variables of the scope it was created in, even after that scope has finished. Prototypes are how JavaScript objects inherit: a failed property lookup continues up the prototype chain.",
					outcomes: ['Use a closure to keep private state', 'Describe how the prototype chain resolves a property', 'Relate classes to prototypes'],
					code: {
						lang: 'js',
						caption: 'A closure keeping private state',
						body: `function counter() {
  let count = 0
  return () => ++count
}

const next = counter()
next() // 1
next() // 2`,
					},
					quiz: [
						q('What is a closure?', ['A function that remembers the variables from where it was created', 'A way to close a browser tab', 'A private class field'], 0, 'The returned function in the sample still sees count after counter() has returned.'),
						q('If a property is not found on an object, JavaScript looks next…', ['In the global object', "In the object's prototype", 'It throws immediately'], 1, 'The lookup walks the prototype chain and returns undefined at the end if nothing matches.'),
					],
				},
				{
					title: 'Modules and Bundlers',
					slug: '3-modules-and-bundlers',
					duration: '14 min',
					summary: 'ES modules split code into files with explicit imports and exports. Bundlers and dev servers such as Vite resolve those imports, transform modern syntax and produce optimised files for the browser.',
					outcomes: ['Export and import named and default values', 'Explain what a bundler adds to modules', 'Split a script into modules'],
					code: {
						lang: 'js',
						caption: 'Named exports and imports',
						body: `// math.js
export const add = (a, b) => a + b
export default function multiply(a, b) { return a * b }

// main.js
import multiply, { add } from './math.js'`,
					},
					quiz: [
						q('What does a bundler such as Vite help with?', ['Combining and optimising modules and assets for the browser', 'Writing database queries', 'Replacing the DOM'], 0, 'Bundlers resolve imports, transform code and minify the output. Vite also provides a fast dev server.'),
						q("Which statement imports a module's default export?", ["import add from './math.js'", "import { add } from './math.js'", "export add from './math.js'"], 0, 'Default imports have no braces, and named imports do.'),
					],
				},
				{
					title: 'Error Handling and Debugging',
					slug: '4-error-handling-and-debugging',
					duration: '17 min',
					summary: 'Errors are normal. try, catch and finally let you recover, while the console, the debugger and the network panel let you find the cause. Read the message and stack trace first, then reproduce before changing anything.',
					outcomes: ['Handle errors with try, catch and finally', 'Throw meaningful errors', 'Use breakpoints and the network panel to find a bug'],
					code: {
						lang: 'js',
						caption: 'Recovering from bad input',
						body: `try {
  const data = JSON.parse(userInput)
  render(data)
} catch (err) {
  console.warn('Invalid JSON:', err.message)
} finally {
  stopSpinner()
}`,
					},
					quiz: [
						q('Which block runs whether or not an error was thrown?', ['catch', 'finally', 'else'], 1, 'finally is the place for cleanup such as hiding a spinner.'),
						q('What is the best first step when you meet a bug?', ['Rewrite the function', 'Reproduce it and read the error message and stack trace', 'Add random console.log calls everywhere'], 1, 'The error usually names the file and line. Reproducing it reliably is the foundation of every fix.'),
					],
				},
				{
					title: 'JavaScript Best Practices',
					slug: '5-javascript-best-practices',
					duration: '19 min',
					summary: 'Habits that keep code readable: strict equality, small named functions, const by default, early returns, and meaningful names. Linters and formatters automate many of them so reviews can focus on design.',
					outcomes: ['Use strict equality and avoid implicit coercion', 'Split long functions into small, named ones', 'Set up a linter and a formatter'],
					code: {
						lang: 'js',
						caption: 'Why strict equality',
						body: `0 == ''    // true  (the types are coerced first)
0 === ''   // false (different types)

const isEmpty = (list) => list.length === 0
if (isEmpty(items)) return`,
					},
					quiz: [
						q('Why prefer === to ==?', ['It is shorter', 'It does not coerce types before comparing', 'It works on objects only'], 1, '== converts values before comparing, which produces surprises such as 0 == "".'),
						q('A good reason to extract a function is to…', ['Make the file longer', 'Give a piece of logic a name and make it reusable and testable', 'Avoid using const'], 1, 'A well-named function documents intent and can be tested on its own.'),
					],
				},
			],
		},
		{
			title: 'Building Interactive Web Apps with Vue.js',
			slug: '6-building-interactive-web-apps-vuejs',
			blurb: 'Components, reactivity, state and shipping a real app.',
			icon: 'cube',
			lessons: [
				{
					title: 'Introduction to Vue.js',
					slug: '1-intro-to-vuejs',
					duration: '14 min',
					summary: 'Vue is a framework for building user interfaces from components. State is reactive: change a value and the parts of the page that depend on it update automatically. Single-file components keep a template, script and styles together.',
					outcomes: ['Create a component with reactive state', 'Bind state into a template', 'Handle events in a template'],
					code: {
						lang: 'vue',
						caption: 'A reactive counter',
						body: `<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>

<template>
  <button @click="count++">Clicked {{ count }} times</button>
</template>`,
					},
					quiz: [
						q('What does ref() create?', ['A reactive reference whose value is read and written through .value in script', 'A DOM element', 'A global variable'], 0, 'In templates, refs are unwrapped automatically, so you write count and not count.value.'),
						q('In <script setup>, top-level variables are…', ['Private to the script', 'Available in the template', 'Shared by every component'], 1, 'script setup exposes top-level bindings to the template without a return statement.'),
					],
				},
				{
					title: 'Vue Directives and Bindings',
					slug: '2-vue-directives-and-bindings',
					duration: '16 min',
					summary: 'Directives add behaviour to templates: v-if and v-for control what renders, v-bind (:) and v-on (@) connect attributes and events to state, and v-model keeps a form control in sync with a value.',
					outcomes: ['Render lists and conditionals', 'Bind attributes, classes and events', 'Use v-model on form controls'],
					code: {
						lang: 'vue',
						caption: 'A searchable list',
						body: `<input v-model="query" placeholder="Search">

<ul>
  <li
    v-for="l in filtered"
    :key="l.slug"
    :class="{ active: l.slug === current }"
  >{{ l.title }}</li>
</ul>
<p v-if="!filtered.length">No results</p>`,
					},
					quiz: [
						q('Why give v-for items a :key?', ['So Vue can track each item and update the DOM correctly', 'To style them', 'To make the list sortable by default'], 0, 'Stable keys let Vue move and reuse elements instead of re-rendering them from scratch.'),
						q('What does v-model on an input do?', ['Binds the input and a state value in both directions', 'Validates the input', 'Submits the form'], 0, 'Typing updates the state, and changing the state updates the input.'),
					],
				},
				{
					title: 'State Management with Vuex & Pinia',
					slug: '3-state-management-vuex-pinia',
					duration: '18 min',
					summary: 'When many components share state, a store keeps it in one place. Pinia is the officially recommended store for Vue 3, and Vuex is now in maintenance mode, so new projects should start with Pinia. Not every piece of state belongs in a store.',
					outcomes: ['Define a Pinia store with state, getters and actions', 'Decide when to use a store and when to keep state local', 'Recognise Vuex code in an existing project'],
					code: {
						lang: 'js',
						caption: 'A Pinia setup store',
						body: `import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useCounter = defineStore('counter', () => {
  const count = ref(0)
  const double = computed(() => count.value * 2)
  function increment() { count.value++ }
  return { count, double, increment }
})`,
					},
					quiz: [
						q('Which store library does the Vue team recommend for new projects?', ['Vuex', 'Pinia', 'Redux'], 1, 'Pinia is the official successor to Vuex, with a simpler API and better TypeScript support.'),
						q('When is a store worth adding?', ['For every ref in the app', 'When distant components need to share state', 'Never, props are enough'], 1, 'Keep state local until several unrelated components need it. Stores are for shared state.'),
					],
				},
				{
					title: 'Routing with Vue Router',
					slug: '4-routing-with-vue-router',
					duration: '20 min',
					summary: 'Vue Router maps URLs to components so a single-page app can have real, shareable addresses. Dynamic segments carry parameters, nested routes build layouts, and navigation guards control access.',
					outcomes: ['Define routes with dynamic segments', 'Navigate with RouterLink and the router', 'Read route params inside a component'],
					code: {
						lang: 'js',
						caption: 'Routes and reading a param',
						body: `const routes = [
  { path: '/', component: Home },
  { path: '/course/:slug', component: Course },
]

// inside the Course component
const route = useRoute()
console.log(route.params.slug)`,
					},
					quiz: [
						q('How do you read the :slug part of the URL in a component?', ['route.params.slug from useRoute()', 'window.slug', 'document.location.slug'], 0, 'useRoute() returns the current route object, whose params hold the dynamic segments.'),
						q('Why use <RouterLink> instead of <a>?', ['It navigates without a full page reload', 'It loads images faster', 'It disables the back button'], 0, 'RouterLink intercepts the click and updates the view client-side, and it sets an active-link class and attribute.'),
					],
				},
				{
					title: 'Deploying a Vue.js App',
					slug: '5-deploying-vuejs-app',
					duration: '22 min',
					summary: 'Deploying means building optimised files and putting them somewhere users can reach. Static hosts serve the build output directly, while server-rendered apps need a Node host. Check the production build locally first.',
					outcomes: ['Build and preview a production bundle', 'Configure a static host for client-side routing', 'Choose between static and server-rendered deployment'],
					code: {
						lang: 'bash',
						caption: 'Build, then preview what you will ship',
						body: `npm run build     # writes optimised files to dist/
npm run preview   # serves that production build locally`,
					},
					quiz: [
						q('What should you do before deploying?', ['Skip the build and upload the source', 'Run the production build locally and test it', 'Disable minification'], 1, 'The production build can behave differently from the dev server, so preview it first.'),
						q('A single-page app with history-mode routing on a static host needs…', ['A fallback rule serving index.html for unknown paths', 'A database', 'A different browser'], 0, 'Otherwise a refresh on /course/abc asks the server for a file that does not exist and gets a 404.'),
					],
				},
			],
		},
	],
}

export default course
