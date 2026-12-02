import React from 'react';
export default function Brands({data}){return <div className="brand-section gray-bg"><div className="container stack-strip" aria-label="Technologies principales">{data.map(t=><span key={t}>{t}</span>)}</div></div>}
