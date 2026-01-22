# Proyecto 3 Atributos - Directivas con Selector de Atributo

Este proyecto demuestra la creación de **directivas de atributo** usando `@HostBinding` y **selectores CSS avanzados** para aplicar estilos a elementos nativos HTML.

## Manual de Creación Paso a Paso

### Paso 1: Crear el proyecto Angular
```powershell
ng new proyecto3_atributos
```

**Opciones durante la creación:**
- ¿Routing? → **No**
- ¿Stylesheet? → **SCSS**

**📚 Explicación técnica:**
- Proyecto enfocado en **directivas de atributo**, no componentes
- Demuestra cómo Angular puede mejorar elementos HTML existentes sin envolverlos en componentes custom

---

### Paso 2: Generar el componente Boton como directiva
```powershell
cd proyecto3_atributos
ng generate component components/boton
```

**📚 Explicación técnica:**
- Aunque se genera como "component", lo convertiremos en una **directiva de atributo**
- Las directivas modifican el comportamiento o apariencia de elementos existentes sin crear nuevos elementos en el DOM

---

### Paso 3: Implementar la directiva Boton con selector de atributo

Edita `src/app/components/boton/boton.ts`:

```typescript
import { Component, Input, ViewEncapsulation, HostBinding } from '@angular/core';

@Component({
  selector: 'button[boton], a[boton]',
  template: '<ng-content></ng-content>',
  styleUrl: './boton.scss',
  encapsulation: ViewEncapsulation.None
})
export class Boton {
  @Input() funcion: 'normal' | 'alternativa' | 'peligrosa' = 'normal';

  @HostBinding('class')
  get clazz(): Record<string, boolean> {
    return {
      'boton': true,
      'boton--funcion-normal': this.funcion === 'normal',
      'boton--funcion-alternativa': this.funcion === 'alternativa',
      'boton--funcion-peligrosa': this.funcion === 'peligrosa',
    };
  }
}
```

**📚 Explicación técnica:**
- **`selector: 'button[boton], a[boton]'`**: Selector de atributo CSS
  - Selecciona elementos `<button>` y `<a>` que tengan el atributo `boton`
  - **CSS Attribute Selector**: Similar a `button[type="submit"]`
  - Permite usar elementos HTML nativos: `<button boton>` o `<a boton href="#">`
  - **Ventaja**: Mantiene semántica HTML (mejor para SEO y accesibilidad)
- **Múltiples selectores con `,`**: Aplica a button O a
  - Reutiliza la misma lógica para diferentes elementos
  - Evita duplicar código

- **`template: '<ng-content></ng-content>'`**: Template mínimo
  - Solo proyecta el contenido del elemento host
  - La directiva no añade elementos adicionales al DOM
  - El HTML final es: `<button class="boton boton--funcion-normal">Texto</button>`

- **`ViewEncapsulation.None`**: Estilos sin encapsulación
  - Los estilos se aplican globalmente
  - **¿Por qué?**: La directiva no crea un elemento wrapper, modifica elementos existentes
  - Con encapsulación default, los estilos no se aplicarían al `<button>` host
  - **Cuidado**: Los estilos `.boton` pueden afectar a otros botones sin la directiva

- **`@HostBinding('class')`**: Vincula clases al elemento host
  - **Host element**: El elemento HTML en el que se aplica la directiva (`<button>`)
  - Angular añade las clases especificadas al `<button boton>`
  - **Alternativa sin HostBinding**:
    ```typescript
    // Menos declarativo
    constructor(private el: ElementRef) {
      this.el.nativeElement.classList.add('boton');
    }
    ```

- **Getter `get clazz()`**: Función que retorna objeto de clases
  - Se ejecuta en cada ciclo de detección de cambios
  - Retorna objeto: `{ 'clase': boolean }`
  - Angular añade la clase si el valor es `true`
  - **Ejemplo de retorno**:
    ```javascript
    {
      'boton': true,                        // Siempre se añade
      'boton--funcion-normal': true,        // Se añade si funcion === 'normal'
      'boton--funcion-alternativa': false,  // No se añade
      'boton--funcion-peligrosa': false     // No se añade
    }
    ```

- **`Record<string, boolean>`**: Tipo TypeScript
  - Objeto con keys string y values boolean
  - Equivalente a: `{ [key: string]: boolean }`
  - Type-safe: previene errores como `return { 'clase': 123 }`

**Comparación: Directiva vs Componente:**
```html
<!-- Directiva de atributo (este proyecto) -->
<button boton funcion="peligrosa">Eliminar</button>
<!-- Renderiza: <button class="boton boton--funcion-peligrosa">Eliminar</button> -->

<!-- Componente custom (proyecto3) -->
<boton [funcion]="'peligrosa'">Eliminar</boton>
<!-- Renderiza: <boton><button class="boton...">Eliminar</button></boton> -->
```

Edita `src/app/components/boton/boton.scss`:

```scss
.boton {
  padding: 12px 24px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  transition: all 0.3s ease;
  
  &--funcion-normal {
    background-color: #2196F3;
    color: white;
    
    &:hover {
      background-color: #1976D2;
      box-shadow: 0 4px 8px rgba(33, 150, 243, 0.3);
    }
  }
  
  &--funcion-alternativa {
    background-color: #FF9800;
    color: white;
    
    &:hover {
      background-color: #F57C00;
      box-shadow: 0 4px 8px rgba(255, 152, 0, 0.3);
    }
  }
  
  &--funcion-peligrosa {
    background-color: #F44336;
    color: white;
    
    &:hover {
      background-color: #D32F2F;
      box-shadow: 0 4px 8px rgba(244, 67, 54, 0.3);
    }
  }
}
```

**📚 Explicación técnica:**
- **`text-decoration: none`**: Importante para `<a>` links
  - Elimina el subrayado default de los enlaces
  - Sin esto, los links tendrían subrayado azul
- **`display: inline-block`**: Permite padding en elementos inline
  - `<a>` por defecto es `inline`, no acepta padding vertical
  - `inline-block` permite padding/margin completo
- **Estilos universales**: Funcionan tanto para `<button>` como `<a>`
  - Mismo aspecto visual independientemente del elemento HTML
  - Consistencia en el design system

---

### Paso 4: Implementar el componente App

Edita `src/app/app.ts`:

```typescript
import { Component, signal } from '@angular/core';
import { Boton } from './components/boton/boton';

@Component({
  selector: 'app-root',
  imports: [Boton],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('proyecto3_atributos');
}
```

Edita `src/app/app.html`:

```html
<div class="ejemplos">
  <h2>Ejemplos de uso del componente botón</h2>
  
  <h3>Botones HTML con directiva</h3>
  <button boton funcion="normal">Más información</button>
  <button boton funcion="alternativa">Más información</button>
  <button boton funcion="peligrosa">Más información</button>
  
  <h3>Enlaces con directiva</h3>
  <a boton funcion="normal" href="#">Más información</a>
  <a boton funcion="alternativa" href="#">Más información</a>
  <a boton funcion="peligrosa" href="#">Más información</a>
  
  <h3>Sin especificar función (usa default 'normal')</h3>
  <button boton>Botón por defecto</button>
</div>
```

**📚 Explicación técnica:**
- **Atributo sin valor**: `<button boton>`
  - Angular detecta la presencia del atributo
  - No es necesario `<button boton="true">`
  - Suficiente para activar la directiva
- **Mismo estilo, diferentes elementos**:
  - `<button boton>` → Botón accesible, clickeable
  - `<a boton href="#">` → Link con apariencia de botón
  - **Cuándo usar cada uno**:
    - `<button>`: Acciones (submit, abrir modal, ejecutar función)
    - `<a>`: Navegación (ir a otra página, scroll a sección)
- **Mixing atributos HTML con Angular**:
  ```html
  <button boton funcion="peligrosa" type="submit" disabled>
  <!-- Atributos HTML nativos + directiva Angular -->
  ```
- **Accesibilidad mejorada**:
  - `<button>`: Navegable con teclado (Tab, Enter)
  - `<a>`: Screen readers anuncian como "link"
  - Semántica correcta según uso

---

### Paso 5: Ejecutar el servidor de desarrollo

```powershell
ng serve
```

Abre http://localhost:4200

**📚 Explicación técnica:**
- Verás 7 botones/links con estilos idénticos
- Inspecciona con Chrome DevTools:
  - `<button class="boton boton--funcion-normal" boton="">Más información</button>`
  - Atributo `boton=""` presente (vacío es válido)
  - Clases añadidas por `@HostBinding`
- Prueba accesibilidad:
  - Tab para navegar entre elementos
  - Enter activa botones, links navegan

---

## Conceptos Clave Demostrados

✅ **Directivas de atributo**: Modificar elementos existentes  
✅ **Selector de atributo CSS**: `button[boton]`  
✅ **@HostBinding**: Vincular propiedades al elemento host  
✅ **ViewEncapsulation.None**: Estilos sin encapsulación  
✅ **Múltiples selectores**: Aplicar a diferentes elementos  
✅ **Semántica HTML**: Usar elementos correctos según contexto  
✅ **Accesibilidad**: Mantener funcionalidad nativa de HTML  

---

## Arquitectura: Directiva de Atributo

```
HTML Template                      DOM Renderizado
┌──────────────────────┐          ┌────────────────────────────────┐
│ <button boton        │          │ <button class="boton           │
│   funcion="normal">  │  ────>   │   boton--funcion-normal"       │
│   Texto              │          │   boton="" funcion="normal">   │
│ </button>            │          │   Texto                        │
└──────────────────────┘          │ </button>                      │
                                  └────────────────────────────────┘
                                   ↑
                        @HostBinding añade clases
```

---

## Comparación: Directiva vs Componente

| Aspecto                | Directiva `button[boton]`   | Componente `<boton>`        |
|------------------------|-----------------------------|-----------------------------|
| **DOM generado**       | `<button class="...">`      | `<boton><button>...</>`     |
| **Elementos extra**    | No                          | Sí (wrapper)                |
| **Semántica HTML**     | Nativa (`<button>`, `<a>`)  | Custom element              |
| **Accesibilidad**      | Perfecta (nativo)           | Requiere ARIA               |
| **CSS externos**       | Compatible                  | Puede chocar                |
| **Uso típico**         | Mejorar elementos HTML      | Crear nuevos componentes    |

**Cuándo usar directivas:**
- ✅ Aplicar estilos a elementos nativos
- ✅ Añadir comportamiento a HTML existente
- ✅ Integrar con librerías que requieren HTML específico
- ✅ Maximizar accesibilidad y SEO

**Cuándo usar componentes:**
- ✅ Crear UI custom compleja
- ✅ Encapsular lógica + template + estilos
- ✅ Reutilizar estructuras HTML completas

---

## @HostBinding en Profundidad

```typescript
// Vincula diferentes propiedades del host
export class MiDirectiva {
  @HostBinding('class.active') isActive = true;
  // Añade clase 'active' si isActive === true
  
  @HostBinding('attr.aria-label') ariaLabel = 'Botón';
  // Añade atributo: <button aria-label="Botón">
  
  @HostBinding('style.color') color = 'red';
  // Añade estilo inline: <button style="color: red">
  
  @HostBinding('disabled') isDisabled = false;
  // Añade propiedad: <button disabled> si true
}
```

---

## Tipos de Directivas en Angular

1. **Directivas de Componente**: 
   - Tienen template propio
   - `selector: 'mi-componente'`
   
2. **Directivas de Atributo** (este proyecto):
   - Modifican apariencia/comportamiento
   - `selector: '[miDirectiva]'`
   - Ejemplos Angular: `ngClass`, `ngStyle`
   
3. **Directivas Estructurales**:
   - Modifican estructura del DOM
   - `*ngIf`, `*ngFor`, `*ngSwitch`

---

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
