import React from 'react';
import SectionHeading from './SectionHeading';
export default function Education({data}){return <section className="section education-section" id="education"><div className="container"><SectionHeading miniTitle="Formation" title="Diplômes & <span>études</span>"/><div className="row gy-3">{data.map(x=><div className="col-md-6" key={x.title}><article className="skill-card"><span className="education-year">{x.year}</span><h3>{x.title}</h3><p>{x.school}</p></article></div>)}</div></div></section>}
