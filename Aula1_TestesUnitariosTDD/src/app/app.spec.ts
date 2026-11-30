// app.spec.ts - TESTE automatizado do componente App (roda com: ng test).
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

// TODO 1 (APP.SPEC): rode "ng test" e leia o erro: NG0201 No provider found for _Store.
//   O Header usa Store e HttpClient: entregue essas dependências em "providers":
//     provideRouter([]),
//     provideStore(),
//     provideState(cursosFeature),
//     provideHttpClient(),
//     provideHttpClientTesting(),   // nenhuma requisição sai de verdade
//   Imports necessários:
//     import { provideHttpClient } from '@angular/common/http';
//     import { provideHttpClientTesting } from '@angular/common/http/testing';
//     import { provideState, provideStore } from '@ngrx/store';
//     import { cursosFeature } from '@core/state/cursos.feature';
describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('deve criar o app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('deve mostrar o título no cabeçalho', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;
    expect(html.querySelector('.marca strong')?.textContent).toContain('Portal do Aluno');
  });
});
