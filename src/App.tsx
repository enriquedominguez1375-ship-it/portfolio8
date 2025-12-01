import { Canvas } from '@react-three/fiber';
import BackgroundScene from './BackgroundScene'; // Tu escena de cubos
import GlassPanel from './GlassPanel'; // Componente del panel de cristal

function App() {
    return (
        // Contenedor principal que ocupa toda la pantalla y se coloca detrás del contenido HTML
        <div style={{ width: '100vw', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: -1 }}>
            <Canvas
                // Configuración clave: Fondo claro
                style={{ background: '#EEEEEE' }}
                // Ajuste de cámara para ver ambos elementos (panel y fondo)
                camera={{ position: [0, 0, 15], fov: 60 }}
            >
                {/* El orden de renderizado es importante para la profundidad (Z):
                  1. GlassPanel (está en z=5, más cerca de la cámara)
                  2. BackgroundScene (está en z=0, más lejos)
                */}
                <GlassPanel />
                <BackgroundScene />

                {/* Luz global de ambiente para iluminar la escena */}
                <ambientLight intensity={0.5} />
            </Canvas>

            {/* CONTENIDO HTML DE PRIMER PLANO
              MODIFICACIÓN CLAVE AQUÍ:
              - Se establece 'maxHeight' para que no exceda el 85% del alto de la ventana.
              - Se añade 'overflowY: "auto"' para que aparezca el scroll si el contenido es muy largo.
            */}
            <div style={{
                position: 'absolute',
                zIndex: 10,
                color: '#333333',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                maxWidth: '800px', // Ancho máximo para portafolio
                width: '90vw',
                maxHeight: '85vh', // NUEVO: Altura máxima de la ventana visible
                overflowY: 'auto', // NUEVO: Permite el desplazamiento vertical
                padding: '3rem',
                textAlign: 'left',
                backgroundColor: 'rgba(255, 255, 255, 0.05)', // Fondo muy sutil
                borderRadius: '1rem',
                boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)', // Sombra elegante
                backdropFilter: 'blur(3px)', // Efecto de desenfoque detrás del texto
            }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem', color: '#007ACC' }}>[TU NOMBRE COMPLETO]</h1>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '500', marginBottom: '1.5rem', color: '#555' }}>Desarrollador Full Stack | Especialista en Experiencias 3D</h2>

                <section style={{ marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid #ddd' }}>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '0.5rem' }}>Acerca de Mí</h3>
                    <p style={{ fontSize: '1rem', lineHeight: '1.6' }}>
                        Ingeniero de Software con [X] años de experiencia. Me especializo en React y Three.js, creando interfaces de usuario modernas y aplicaciones web interactivas con un enfoque en la optimización y la accesibilidad. Mi pasión es fusionar la lógica de negocio con el diseño estético para crear soluciones innovadoras.
                    </p>
                    <p style={{ fontSize: '1rem', marginTop: '1rem' }}>
                        ¡Conéctate conmigo! Puedes enviarme un mensaje a mi correo:
                        <a
                            href="mailto:tu.correo@ejemplo.com"
                            style={{ color: '#007ACC', textDecoration: 'underline', fontWeight: '600', marginLeft: '0.5rem' }}
                        >
                            tu.correo@ejemplo.com
                        </a>
                    </p>
                </section>

                <section style={{ marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid #ddd' }}>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '0.75rem' }}>Habilidades Clave</h3>
                    {/* Estilo de tags o "chips" para las habilidades */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {['React', 'TypeScript', 'Three.js', 'Node.js', 'MongoDB', 'Tailwind CSS', 'WebGL', 'UI/UX'].map(skill => (
                            <span key={skill} style={{
                                backgroundColor: '#007ACC',
                                color: 'white',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '9999px',
                                fontSize: '0.875rem',
                                fontWeight: '500'
                            }}>
                                {skill}
                            </span>
                        ))}
                    </div>
                </section>

                <section>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '0.75rem' }}>Proyectos Destacados</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <li>
                            <a href="[ENLACE_A_PROYECTO_1]" style={{ color: '#007ACC', textDecoration: 'none', fontWeight: '500' }}>
                                Aplicación de Visualización 3D (Demo en Three.js)
                            </a>
                        </li>
                        <li>
                            <a href="[ENLACE_A_PROYECTO_2]" style={{ color: '#007ACC', textDecoration: 'none', fontWeight: '500' }}>
                                Plataforma de E-commerce de Alto Rendimiento
                            </a>
                        </li>
                        <li>
                            <a href="[ENLACE_A_PROYECTO_3]" style={{ color: '#007ACC', textDecoration: 'none', fontWeight: '500' }}>
                                Librería de Componentes Reutilizables
                            </a>
                        </li>
                    </ul>
                </section>

                {/* Puedes añadir mucho más contenido aquí para probar el scroll */}
                <section style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f0f0f0', borderRadius: '0.5rem' }}>
                    <p>
                        **Espacio de Pruebas de Scroll:** Si empiezas a añadir contenido muy extenso (como una biografía detallada, tu historial laboral completo, o descripciones largas de proyectos), esta área hará que la barra de desplazamiento aparezca en el panel de cristal. Esto asegura que la página principal no haga scroll y que solo el contenido de tu portafolio se mueva dentro del panel flotante.
                        <br/><br/>
                        Este es solo un texto de relleno para demostrar la funcionalidad de desplazamiento vertical.
                        <br/><br/>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                        <br/><br/>
                        Continuación del texto largo...
                        <br/><br/>
                        Final del espacio de pruebas.
                    </p>
                </section>

            </div>
        </div>
    );
}

export default App;