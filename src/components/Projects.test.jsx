import React from 'react';
import {render,screen,fireEvent,within} from '@testing-library/react';
import '@testing-library/jest-dom';
import Projects from './Projects';
import data from '../data/HomePagdData.json';

beforeAll(()=>{
 if(!HTMLDialogElement.prototype.showModal){HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')}}
 if(!HTMLDialogElement.prototype.close){HTMLDialogElement.prototype.close=function(){this.removeAttribute('open')}}
});
test('filters projects and opens the anonymized ZELTY case',()=>{
 render(<Projects data={data.projects}/>);
 fireEvent.change(screen.getByRole('searchbox'),{target:{value:'zelty'}});
 expect(screen.getByText('1 résultat')).toBeInTheDocument();
 expect(screen.getByRole('heading',{name:'Avomark Popup360 – ZELTY'})).toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:/détails du projet/i}));
 const dialog=screen.getByRole('dialog');
 expect(within(dialog).getByText('Capture anonymisée')).toBeInTheDocument();
 fireEvent.click(within(dialog).getByRole('button',{name:'Fermer les détails'}));
 expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
test('category filtering and zero results',()=>{
 render(<Projects data={data.projects}/>);
 fireEvent.click(screen.getByRole('button',{name:'DevOps & IA'}));
 expect(screen.getByText('2 résultats')).toBeInTheDocument();
 fireEvent.change(screen.getByRole('searchbox'),{target:{value:'no-match-123'}});
 expect(screen.getByText('Aucun résultat. Essayez un autre mot-clé.')).toBeInTheDocument();
});
