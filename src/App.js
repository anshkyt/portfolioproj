import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, AudioLines, Pill, ChartSpline, PackageOpen, Github } from 'lucide-react';

const projects = [
  [PackageOpen, 'OrderListify', 'Web app + extension', 'From order email to eBay listing', 'I built a tool that turns order confirmation emails into eBay listing drafts. Sellers can import an email, review the item details and use a Chrome or Edge extension to fill in the listing form before publishing.', 'JavaScript · Node.js · Gmail API · Google OAuth', 'https://orderlistify.com/signin', 'https://github.com/anshkyt/orderlistify'],
  [AudioLines, 'Trialo', 'Fall 2026', 'HackRU · Regeneron track winner', 'Scan a QR code to start a voice interview for a clinical trial. I built the branching conversation and mapped synthetic patient answers to screening criteria, flagging uncertain cases for human review.', 'Next.js · TypeScript · Supabase · ElevenLabs', 'https://trialo-regen.netlify.app/portal/sign-in?redirect_url=https%3A%2F%2Ftrialo-regen.netlify.app%2F', 'https://github.com/anshkyt/Trialo'],
  [ChartSpline, 'Intellistock', 'Feb 2026', '36% faster calculations', 'I built a stock analyzer that cleans 30 days of market data and calculates a 14-period relative strength index. Vectorizing the calculation in Pandas cut processing time by 36% compared with a loop.', 'Python · Flask · Pandas · yfinance', 'https://intellistock-ai.vercel.app/', 'https://github.com/anshkyt/intellistock-ai'],
  [Pill, 'MedTrack', 'Dec 2025', '90 days of medication history', 'I built an interactive dashboard that shows how often people take their medication over time. Eight API endpoints handle authenticated requests and validate records before the server calculates adherence.', 'React · Flask · SQLAlchemy · JWT · Chart.js', 'https://medtrack-app-eta.vercel.app/dashboard', 'https://github.com/anshkyt/medtrack-app']
];

const jobs = [
  ['MedLife Pharmacy','Software Developer','May 2025 – Present','I built PostgreSQL models and REST APIs for 1,000+ patient records. Indexing cut retrieval latency by 42%, and batch processing helped reduce prescription turnaround time by 30%. I also automated reconciliation for 100+ daily inventory entries using Java and SQL.'],
  ['Handshake AI','AI Data Trainer','Nov 2025 – Jan 2026','I evaluated 500+ language model responses with Python and structured JSON, identifying factual errors, inconsistent reasoning and missed instructions.'],
  ['NetServ','Software Engineer','Jul 2025 – Aug 2025','I simulated concurrent workloads to find backend bottlenecks, improving system efficiency by 40%. I also traced JavaScript errors and tested fixes for HTML defects.'],
  ['PALS Learning Center','Software Developer & Tutor','Dec 2024 – Mar 2025','I built a React and Flask platform for 50+ student records. Automated updates cut manual data entry time by 53%, and server-side validation reduced duplicates.']
];

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: process.env.REACT_APP_EMAILJS_SERVICE_ID || 'service_34l57gm',
          template_id: process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_6azh2mb',
          user_id: process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'q-tnTlNCu04xF8NF8',
          template_params: {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
            to_email: 'ansh.krishna1@gmail.com'
          }
        })
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };


  return <footer id="contact">
    <div><h2>Let’s talk.</h2>
      <a href="mailto:ansh.krishna1@gmail.com">ansh.krishna1@gmail.com</a>
      <p><a href="https://github.com/anshkyt">GitHub ↗</a>　<a href="https://www.linkedin.com/in/ansh-krishna-99b344243/">LinkedIn ↗</a></p>
    </div>
    <form onSubmit={handleSubmit}>
      <label>Name<input required name="name" autoComplete="name" value={formData.name} onChange={handleInputChange}/></label>
      <label>Email<input required type="email" name="email" autoComplete="email" value={formData.email} onChange={handleInputChange}/></label>
      <label>Message<textarea required rows="3" name="message" value={formData.message} onChange={handleInputChange}/></label>
      <button disabled={formStatus==='sending'}>{formStatus==='sending'?'Sending…':'Send message'} <ArrowUpRight/></button>
      <p role="status">{formStatus==='success'?'Thanks! Your message was sent.':formStatus==='error'?'Couldn’t send. Please email me directly.':''}</p>
    </form>
    <a href="#top">Back to top ↑</a>
  </footer>;
}

const roles = ['Full-stack developer', 'Software developer', 'AI developer', 'Data analyst'];

function TypingHeadline() {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;

    function restart() {
      clearTimeout(timer);
      let index = 0;
      let length = roles[0].length;
      let deleting = true;
      setText(roles[0]);
      if (motion.matches) return;

      function tick() {
        length += deleting ? -1 : 1;
        setText(roles[index].slice(0, length));
        if (length === 0) {
          index = (index + 1) % roles.length;
          deleting = false;
          timer = setTimeout(tick, 250);
        } else if (length === roles[index].length) {
          deleting = true;
          timer = setTimeout(tick, 2300);
        } else {
          timer = setTimeout(tick, deleting ? 42 : 90);
        }
      }
      timer = setTimeout(tick, 2300);
    }

    restart();
    motion.addEventListener('change', restart);
    return () => {
      clearTimeout(timer);
      motion.removeEventListener('change', restart);
    };
  }, []);

  return (
    <h1 aria-label="Full-stack software developer working in AI and data analytics">
      <span aria-hidden="true" className="typed">{text.replace(' ', '\n')}{roles.includes(text) && <span className="period">.</span>}</span>
    </h1>
  );
}

export default function Portfolio() {
  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      }
    });
    const blocks = document.querySelectorAll('main h2, article, details, #about, footer');
    blocks.forEach(block => observer.observe(block));
    return () => observer.disconnect();
  }, []);
  return <div id="top">
    <header>
      <nav>
        <a className="brand" href="#top">Ansh Krishna</a>
        <div className="links"><a href="#work">Projects</a><a href="#experience">Experience</a><a href="#about">About</a></div>
        <a className="cta" href="#contact">Let’s talk <ArrowUpRight/></a>
      </nav>
      <div className="intro">
        <TypingHeadline/>
        <p>I’m Ansh Krishna, a computer science student at Rutgers. I build full-stack apps, automate repetitive tasks, and use AI and data analysis to solve everyday problems.</p>
        <div className="actions"><a className="cta" href="#work">View projects <ArrowDown/></a>
        <a href="/resume2026.pdf" target="_blank" rel="noreferrer">Résumé ↗</a></div>
      </div>
    </header>
    <main>
      <section id="work"><h2>Selected projects</h2>
        <div className="cards">{projects.map(([Icon,name,date,result,description,stack,liveUrl,repoUrl])=>
          <article key={name}><div className="art"><Icon size={96} strokeWidth={1.4}/><small>{date}</small></div>
            <h3>{name}</h3><strong>{result}</strong><p>{description}</p><small>{stack}</small>
            <div className="project-links">
              <a className="live-link" href={liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Click to see demo for ${name}`}>Click to see demo <ArrowUpRight size={19} aria-hidden="true"/></a>
              <a className="live-link" href={repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`View on GitHub: ${name}`}><Github size={18} aria-hidden="true"/> View on GitHub</a>
            </div>
          </article>)}</div>
      </section>
      <section id="experience"><h2>Experience</h2>
        {jobs.map(([name,role,date,description],i)=>
          <details key={name} open={i===0}><summary><b>{name}</b><span>{role}</span><small>{date}</small></summary><p>{description}</p></details>)}
      </section>
      <section id="about"><img src="/me.jpg" alt="Ansh Krishna" loading="lazy"/>
        <div><h2>About me</h2><p>I’m studying computer science at Rutgers University in New Brunswick, New Jersey, with graduation expected in 2027.</p>
        <p>I like working across the stack, from speeding up database queries to designing the screens people use every day. I’ve built tools that turn order emails into eBay listing drafts, analyze stock trends, and guide people through interviews using conversational AI.</p>
        <strong>My toolkit</strong><p>Python, Java, TypeScript, JavaScript, SQL, React, Next.js, Flask, PostgreSQL, Supabase, Pandas, NumPy and Git.</p></div>
      </section>
    </main>
    <Contact/>
  </div>;
}

