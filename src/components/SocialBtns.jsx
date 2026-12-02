import React from 'react';
export default function SocialBtns({socialBtns,variant=''}){return <div className={`professional-links ${variant}`}>{socialBtns?.map(item=><a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`${item.label} – nouvel onglet`}>{item.label} ↗</a>)}</div>}
