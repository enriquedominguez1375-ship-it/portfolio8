import * as THREE from 'three';
import { useThree, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { useRef } from 'react';

/**
 * Componente que crea un panel de cristal flotante en el centro de la escena.
 * El material es MeshPhysicalMaterial para simular efectos de cristal y refracción.
 */
export default function GlassPanel() {
    // Obtenemos el tamaño del viewport para que el panel cubra una porción razonable de la pantalla
    const { viewport } = useThree();
    const meshRef = useRef<THREE.Mesh>(null!);

    // Define las dimensiones del panel (lo haremos grande y plano)
    // 80% del ancho visible y 80% del alto visible
    const panelWidth = viewport.width * 0.8;
    const panelHeight = viewport.height * 0.8;

    // Pequeña animación de flotación sutil para que el panel no esté completamente estático
    useFrame((state) => {
        if (meshRef.current) {
            // Animación sutil en el eje Z (profundidad)
            meshRef.current.position.z = 5 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
        }
    });

    return (
        <group>
            {/* Posicionamos el panel más adelante que la escena de fondo (cubos en z=0) */}
            {/* El valor de Z=5 asegura que esté visible y en primer plano */}
            <mesh ref={meshRef} position={[0, 0, 5]}>

                {/* Geometría plana que sirve de marco */}
                <planeGeometry args={[panelWidth, panelHeight]} />

                {/* 💥 Material Físico para el efecto de cristal */}
                <meshPhysicalMaterial
                    color={0xFFFFFF} // Color base blanco o muy claro
                    transparent={true}
                    opacity={0.1} // Opacidad muy baja para máxima transparencia
                    transmission={0.99} // Máxima transmisión de luz (parece cristal)
                    roughness={0.0} // Completamente pulido
                    metalness={0.1} // Reflejos sutiles
                    ior={1.5} // Índice de refracción (típico del cristal)
                    thickness={0.1} // Grosor simulado
                    side={THREE.DoubleSide} // Renderiza ambos lados de la malla
                />
            </mesh>

            {/* Luz interna: Una luz sutil detrás del panel para darle un poco de brillo al cristal */}
            <pointLight
                position={[0, 0, 5]}
                intensity={5}
                color={0xFFFFFF} // Luz blanca
                distance={5}
                decay={2}
            />
        </group>
    );
}