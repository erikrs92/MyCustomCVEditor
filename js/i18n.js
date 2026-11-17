const I18n=(()=>{
  const english={
    'Creador de CV':'CV Builder',
    'Aplicar distribución':'Apply layout','Cargar demo del diseño':'Load design demo',
    'La distribución ordena y añade secciones recomendadas vacías sin borrar tus textos. La demo reemplaza el contenido con datos ficticios, previa confirmación.':'The layout sorts and adds empty recommended sections without deleting your text. The demo replaces the content with fictional data after confirmation.',
    'Esto reemplazará el contenido y los ajustes actuales con la demo de "{name}". Exporta tu JSON primero si deseas conservarlos. ¿Continuar?':'This will replace your current content and settings with the demo for "{name}". Export your JSON first if you want to keep them. Continue?',
    'No se pudieron cargar los datos del diseño: {error}':'Could not load the design data: {error}',
    '⠿ Editor — arrastra para mover':'⠿ Editor — drag to move',
    'Flotar':'Float','Acoplar':'Dock','Contenido':'Content','Diseño':'Design',
    'Idioma de la interfaz':'Interface language',
    'El idioma cambia los títulos estándar del CV, no tus descripciones ni títulos personalizados.':'The language changes standard CV headings, not your descriptions or custom headings.',
    'Contacto':'Contact','Perfil':'Profile','Experiencia':'Experience','Educación':'Education',
    'Habilidades':'Skills','Idiomas':'Languages','Certificaciones':'Certifications',
    'Nombre completo':'Full name','Puesto / Título':'Position / Title','Email':'Email',
    'Teléfono':'Phone','Ciudad':'City','Web / LinkedIn':'Website / LinkedIn','Foto':'Photo',
    'Secciones':'Sections','Texto libre':'Free text','Lista de entradas (cargo, fechas…)':'Entries (position, dates…)',
    'Etiquetas / lista corta':'Tags / short list','+ Nueva sección':'+ New section',
    'Nueva sección':'New section','Plantilla':'Template','Clásica':'Classic',
    'Moderna (barra lateral)':'Modern (sidebar)','Minimalista':'Minimal',
    'Banner con color (2 columnas)':'Color banner (2 columns)',
    'Barra lateral oscura con foto':'Dark sidebar with photo','Elegante (fechas a la derecha)':'Elegant (dates on the right)',
    'Nuevas':'New','Lateral claro + cinta de color':'Light sidebar + color ribbon',
    'Lateral oscuro + foto con marco':'Dark sidebar + framed photo',
    'Cabecera oscura + lateral de color':'Dark header + colored sidebar',
    'Lateral con foto redonda':'Sidebar with round photo','Franja de color lateral':'Colored side strip',
    'Una columna con línea de color':'One column with colored line',
    'Barra superior + secciones con etiqueta':'Top bar + labeled sections',
    'Limpia en negro':'Clean black','Serif centrada':'Centered serif',
    'Cabecera centrada de color':'Centered colored header',
    'Secciones con etiqueta a la izquierda':'Sections with left-hand labels',
    'Libre (zonas configurables)':'Free (configurable zones)','ATS (una columna, texto plano)':'ATS (one column, plain text)',
    'Diseño general de secciones':'General section layout',
    'Estilo de título (se puede cambiar por sección)':'Heading style (can be changed per section)',
    'Según plantilla (no tocar)':'Use template style (unchanged)',
    'Subrayado de color':'Colored underline','Línea gris fina':'Thin gray line',
    'Solo texto de color':'Colored text only','Fondo de color (etiqueta)':'Colored background (label)',
    'Fondo de color (banda ancha)':'Colored background (wide band)',
    'Recuadro con título sobre el borde':'Box with heading on the border',
    'Título a la izquierda':'Heading on the left','Barra vertical':'Vertical bar','Sin título':'No heading',
    'Fechas de las entradas':'Entry dates','Según plantilla':'Use template style',
    'A la derecha':'On the right','Columna izquierda':'Left column','Línea de tiempo':'Timeline',
    'Habilidades / idiomas (niveles)':'Skills / languages (levels)','Según opciones de abajo':'Use options below',
    'Etiquetas':'Tags','Barras':'Bars','Puntos':'Dots','Lista con viñetas':'Bulleted list',
    'Texto':'Text','Plantilla Libre':'Free template','Cabecera':'Header','Simple':'Simple',
    'Con línea':'With line','Fondo suave':'Soft background','Color de acento':'Accent color',
    'Color oscuro':'Dark color','Barra lateral':'Sidebar','Izquierda':'Left','Derecha':'Right',
    'Sin barra':'No sidebar','Fondo de la barra':'Sidebar background','Oscuro':'Dark','Claro':'Light',
    'Acento':'Accent','Transparente':'Transparent','Borde de página':'Page border','Ninguno':'None',
    'Franja izquierda':'Left strip','Franja superior':'Top strip','Ancho de la barra:':'Sidebar width:',
    'Redonda':'Round','Cuadrada':'Square','Esquinas suaves':'Rounded corners','Foto en':'Photo location',
    'Contacto en':'Contact location','Estilos predefinidos (Libre)':'Presets (Free)',
    'Elegir un estilo…':'Choose a style…','Diseño seleccionado':'Selected design',
    'Miniatura del diseño seleccionado':'Selected design thumbnail',
    'Miniatura ilustrativa generada para este diseño; no es una captura exacta.':'Illustrative thumbnail generated for this design; not an exact screenshot.',
    'Cabecera centrada':'Centered header','Línea divisoria':'Divider line','Nombre en color':'Colored name',
    'Color de fondo de la página':'Page background color','Color barra lateral (moderna)':'Sidebar color (modern)',
    'Tipografía':'Font','Sans moderna':'Modern sans','Serif (Georgia)':'Serif (Georgia)','Trebuchet':'Trebuchet',
    'Mono':'Monospace',"Garamond":'Garamond','Tamaño de texto:':'Text size:',
    'Espaciado entre secciones:':'Section spacing:','Alineación del texto':'Text alignment',
    'Justificado (bordes parejos)':'Justified (aligned edges)',
    'Espacio entre experiencias/entradas:':'Experience / entry spacing:',
    'Mostrar foto':'Show photo','Barras de nivel en etiquetas (escribe':'Level bars in tags (enter',
    'Nombre:80':'Name:80','Habilidades e idiomas como texto simple':'Skills and languages as plain text',
    'Incluir metadatos JSON-LD (Schema.org)':'Include JSON-LD metadata (Schema.org)',
    'CSS personalizado (avanzado)':'Custom CSS (advanced)','Restablecer diseño':'Reset design',
    'Imprimir / PDF':'Print / PDF','Exportar JSON':'Export JSON','JSON Resume':'JSON Resume',
    'Importar JSON':'Import JSON','Importar PDF (LinkedIn)':'Import PDF (LinkedIn)','Descargar HTML':'Download HTML',
    'Compatibilidad ATS':'ATS compatibility','Sin problemas detectados.':'No issues detected.',
    'La barra lateral (2 columnas) puede desordenar la lectura del ATS.':'The sidebar (2 columns) may disrupt ATS reading order.',
    'La foto puede ser ignorada o causar errores en el parser.':'The photo may be ignored or cause parsing errors.',
    'Las etiquetas son menos fiables que el texto simple.':'Tags are less reliable than plain text.',
    'Faltan email o teléfono.':'Email or phone is missing.',
    'No se detecta una sección de Experiencia (lista de entradas).':'No Experience section (entries) was detected.',
    'Hay entradas sin fechas.':'Some entries have no dates.',
    'El CSS personalizado puede alterar la estructura.':'Custom CSS may change the structure.',
    'Entradas':'Entries','Diseño de esta sección':'Section layout','Zona (plantilla Libre)':'Zone (Free template)',
    'Automática':'Automatic','Principal':'Main','Pie de página':'Footer','Ancho':'Width',
    'Completo':'Full','Mitad (junto a otra)':'Half (next to another)','Un tercio':'One third',
    'Columnas del contenido':'Content columns','Estilo de título':'Heading style','General':'General',
    'Subrayado':'Underline','Línea fina':'Thin line','Solo texto':'Text only',
    'Fondo (etiqueta)':'Background (label)','Fondo (banda)':'Background (band)','Recuadro':'Box',
    'A la izquierda':'On the left','Línea corta':'Short line','Punto al margen':'Margin dot',
    'Niveles':'Levels','Lista':'List','Mostrar título y datos en una sola línea':'Show title and details on one line',
    'Tamaño de los títulos de esta sección:':'Section title size:',
    'Tamaño de empresa y fechas (2.º campo):':'Company and date size (second field):',
    'Cargo / Título':'Position / Title','Empresa / Institución':'Company / Institution','Fechas':'Dates',
    'Descripción (usa **texto** para negrita)':'Description (use **text** for bold)',
    'Eliminar':'Delete','+ Añadir entrada':'+ Add entry','Separadas por coma':'Comma-separated',
    'Escribe aquí':'Write here','Arrastra para reordenar':'Drag to reorder','Título de la sección':'Section title',
    '¿Eliminar la sección "{title}"?':'Delete section "{title}"?',
    'No se pudo leer la foto. Intenta seleccionar el archivo de nuevo.':'Could not read the photo. Try selecting the file again.',
    'Archivo no válido':'Invalid file',
    'Esto reemplazará el contenido actual del CV con los datos del PDF. ¿Continuar?':'This will replace the current CV content with the PDF data. Continue?',
    'PDF importado. Revisa los datos: el formato de LinkedIn varía y puede requerir ajustes.':'PDF imported. Review the data: LinkedIn formats vary and may require adjustments.',
    'No se pudo leer el PDF. Asegúrate de que sea el PDF de perfil de LinkedIn ("Guardar como PDF").':'Could not read the PDF. Make sure it is a LinkedIn profile PDF ("Save to PDF").',
    'Miniatura: {name}':'Thumbnail: {name}','{name} (miniatura no encontrada)':'{name} (thumbnail not found)',
    'Barra lateral clara':'Light sidebar','Barra lateral de color':'Colored sidebar',
    'Clásicos serif':'Serif classics','Títulos con fondo o etiqueta':'Background or labeled headings',
    'Cabecera de color':'Colored header','Minimal / una columna':'Minimal / one column',
    'Cuadrícula con pestañas (azul)':'Grid with tabs (blue)',
    'Rosa con foto redonda arriba':'Pink with round photo at the top',
    'Verde oscuro, barra derecha':'Dark green, right sidebar','Línea de tiempo azul':'Blue timeline',
    'Beige con punto y línea':'Beige with dot and line','Naranja con barra derecha':'Orange with right sidebar',
    'Crema elegante (nombre en color)':'Elegant cream (colored name)',
    'Verde lima con etiquetas de fecha':'Lime green with date labels',
    'Clásica negra centrada':'Centered black classic','Banda azul claro':'Light blue band',
    'Minimal negro con divisor':'Minimal black with divider',
    'Línea de tiempo celeste, sin barra':'Sky blue timeline, no sidebar',
    'Celeste con puntos de nivel':'Sky blue with level dots','Serif doble línea centrada':'Centered double-line serif',
    'Barra menta con perfil':'Mint sidebar with profile','Barra azul intenso':'Deep blue sidebar',
    'Rojo con títulos rellenos':'Red with filled headings','Lila con títulos en banda':'Lilac with band headings',
    'Dorado con barra lateral':'Gold with sidebar','Verde azulado con foto':'Teal with photo',
    'Clásico azul, títulos con línea':'Classic blue, lined headings',
    'Naranja, nombre en color':'Orange, colored name','Cabecera oscura minimal':'Minimal dark header',
    'Azul petróleo, nombre grande':'Petrol blue, large name',
    'Azul con barra vertical en títulos':'Blue with vertical heading bars',
    'Banda amarilla serif':'Yellow serif band','Crema serif con fecha en línea':'Cream serif with timeline dates',
    'Salmón centrado, barra derecha':'Centered salmon, right sidebar',
    'Verde con fechas en etiqueta':'Green with labeled dates','Barra clara, negro y barras':'Light sidebar, black and bars',
    'Barra oscura con acento amarillo':'Dark sidebar with yellow accent',
    'Cabecera oscura, títulos rellenos':'Dark header, filled headings','Barra naranja grande':'Large orange sidebar',
    'Cabecera oscura, títulos azules':'Dark header, blue headings',
    'Cabecera gris oscuro con línea de tiempo':'Dark gray header with timeline',
    'Coral con barra derecha clara':'Coral with light right sidebar',
    'Barra gris violeta con foto':'Violet gray sidebar with photo',
    'Línea de tiempo con títulos grandes':'Timeline with large headings',
    'Cabecera oscura, títulos con etiqueta':'Dark header, labeled headings',
    'Violeta con cabecera suave centrada':'Violet with centered soft header',
    'Cabecera oscura, títulos dorados':'Dark header, gold headings','Serif con líneas finas':'Serif with thin lines',
    'Naranja centrado, dos columnas':'Centered orange, two columns','Barra centrada negra':'Centered black sidebar'
  };
  const key='cv-ui-language-v1',sources=new WeakMap();
  let language=localStorage.getItem(key)==='en'?'en':'es';
  function text(source,params={}){
    let result=language==='en'?(english[source]??source):source;
    if(language==='en'&&source.startsWith('Estilo · '))result='Style · '+text(source.slice(9));
    return result.replace(/\{(\w+)\}/g,(match,name)=>params[name]??match);
  }
  const headings=['Contacto','Perfil','Experiencia','Educación','Habilidades','Idiomas','Certificaciones'];
  function canonicalHeading(title){
    const value=title.trim().toLowerCase();
    return headings.find(source=>source.toLowerCase()===value||english[source].toLowerCase()===value)??title;
  }
  function heading(title){
    const source=canonicalHeading(title);
    return headings.includes(source)?text(source):title;
  }
  function remember(node,attribute,value){
    let original=sources.get(node);
    if(!original){original={};sources.set(node,original)}
    if(!(attribute in original))original[attribute]=value;
    return original[attribute];
  }
  function translatePanel(){
    const panel=document.querySelector('#panel');
    const walker=document.createTreeWalker(panel,NodeFilter.SHOW_TEXT);
    for(let node=walker.nextNode();node;node=walker.nextNode()){
      if(node.parentElement.closest('textarea, #uiLanguage, #designName, #dock'))continue;
      const source=remember(node,'text',node.nodeValue);
      node.nodeValue=source.replace(/\S[\s\S]*\S|\S/,value=>text(value));
    }
    panel.querySelectorAll('[placeholder], [title], optgroup').forEach(el=>{
      for(const attribute of ['placeholder','title','label']){
        if(el.hasAttribute(attribute)){
          el.setAttribute(attribute,text(remember(el,attribute,el.getAttribute(attribute))));
        }
      }
    });
    document.documentElement.lang=language;
    document.title=text('Creador de CV');
    document.querySelector('#uiLanguage').value=language;
  }
  function setLanguage(value){
    if(value!=='es'&&value!=='en')throw new Error('Unsupported interface language: '+value);
    localStorage.setItem(key,value);
    language=value;
  }
  return {text,heading,canonicalHeading,translatePanel,setLanguage};
})();
